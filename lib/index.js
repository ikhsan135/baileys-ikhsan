"use strict";

const chalk = require("chalk");

const prefix = chalk.cyanBright("[IKHSAN BAILEYS]");
const time = () => chalk.gray(`[${new Date().toLocaleTimeString("id-ID")}]`);
const methods = ["log", "info", "warn", "error", "debug", "trace"];

for (const method of methods) {
  if (typeof console[method] === "function") {
    const original = console[method].bind(console);
    console[method] = (...args) => {
      original(`${prefix} ${time()}`, ...args);
    };
  }
}

const miniProgress = [
  "[■□□□□□□□□□]",
  "[■■■□□□□□□□□]",
  "[■■■■■■□□□□□]",
  "[■■■■■■■■■□□]",
  "[■■■■■■■■■■■]"
];

(async () => {
  for (let i = 0; i < miniProgress.length; i++) {
    console.log(chalk.green(miniProgress[i]));
    await new Promise((r) => setTimeout(r, 5)); // super cepat
  }
  console.log(chalk.cyanBright("This bot is already running\n"));
})();

console.log(chalk.cyanBright(`Baileys ikhsan dijalankan...`));

var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeWASocket = void 0;

const Socket_1 = __importDefault(require("./Socket"));
exports.makeWASocket = Socket_1.default;

__exportStar(require("../WAProto"), exports);
__exportStar(require("./Utils"), exports);
__exportStar(require("./Types"), exports);
__exportStar(require("./Store"), exports);
__exportStar(require("./Defaults"), exports);
__exportStar(require("./WABinary"), exports);
__exportStar(require("./WAM"), exports);
__exportStar(require("./WAUSync"), exports);

exports.default = Socket_1.default;