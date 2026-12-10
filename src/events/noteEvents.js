const { EventEmitter } = require("node:events");

const taskEvents = new EventEmitter();

module.exports = { taskEvents };
