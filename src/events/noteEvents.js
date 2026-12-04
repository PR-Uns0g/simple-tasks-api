const { EventEmitter } = require("node:events");

const noteEvents = new EventEmitter();

module.exports = { noteEvents };
