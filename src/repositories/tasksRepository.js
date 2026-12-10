const fs = require("node:fs/promises");
const path = require("node:path");

const { logger } = require("../config/logger");

const directoryPath = path.join(__dirname, "..", "..", ".output");
const tasksPath = path.join(directoryPath, "tasks.json");

async function addNewTaskRecord(oldTasksFile, newRecordTitle, requestId) {
  const maxId = oldTasksFile.reduce(
    (max, taskRecord) => Math.max(max, taskRecord.id),
    0,
  );
  const newRecord = {
    id: maxId + 1,
    title: newRecordTitle,
    status: "pending",
  };

  const createdDirectory = await fs.mkdir(directoryPath, { recursive: true });
  if (createdDirectory) {
    logger.info(`Directory ${directoryPath} created.`, { requestId });
  }

  await fs.writeFile(tasksPath, JSON.stringify([...oldTasksFile, newRecord]));
  return newRecord;
}

async function deleteTaskRecord(tasks, idToDelete) {
  const taskToDelete = tasks.find((task) => String(task.id) === idToDelete);
  if (!taskToDelete) return null;

  const remainingTasks = tasks.filter((task) => String(task.id) !== idToDelete);
  await fs.writeFile(tasksPath, JSON.stringify(remainingTasks));

  return taskToDelete;
}

async function updateTaskRecord(tasks, idToUpdate, updates) {
  const taskIndex = tasks.findIndex((task) => String(task.id) === idToUpdate);
  if (taskIndex === -1) return null;

  const currentTask = tasks[taskIndex];
  const areFieldsEqual = Object.entries(updates).every(
    ([key, value]) => value === currentTask[key],
  );

  if (areFieldsEqual) return currentTask;

  const updatedTask = { ...currentTask, ...updates };
  const updatedTasks = [...tasks];
  updatedTasks[taskIndex] = updatedTask;

  await fs.writeFile(tasksPath, JSON.stringify(updatedTasks));
  return updatedTask;
}

async function loadFile() {
  try {
    const fileData = await fs.readFile(tasksPath, "utf-8");
    return JSON.parse(fileData);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

module.exports = {
  loadFile,
  addNewTaskRecord,
  deleteTaskRecord,
  updateTaskRecord,
};
