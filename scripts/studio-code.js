import { Events } from "https://cdn.jsdelivr.net/gh/SharkPool-SP/js-utils/Events.js";
import { prompt } from "./modal.js";
import { ioWrap } from "./utils.js";

const gui = {};
let state = {};

const updateGuiState = function () {
  state = Events.request("REQ_STATE")[0];

  gui.addModuleBtn = document.getElementById("add-module");
  gui.uploadModuleBtn = document.getElementById("upload-module");
  gui.uploadModuleFileInput = gui.uploadModuleBtn.querySelector("input");
};

const _handleModuleUpload = function (event) {
  const files = event.target.files;
  for (const file of files) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const textContent = e.target.result;
      Events.emit("NEW_MODULE", file.name, textContent);
    };
    reader.readAsText(file);
  }

  event.target.value = "";
};

const setup = function () {
  updateGuiState();

  /* Add Module buttons */
  ioWrap(gui.uploadModuleFileInput, "change", _handleModuleUpload);
  ioWrap(gui.uploadModuleBtn, "click", () => gui.uploadModuleFileInput.click());

  ioWrap(gui.addModuleBtn, "click", async () => {
    const name = await prompt("Create Module", "Enter the name of the Module:");
    if (name) Events.emit("NEW_MODULE", name, "");
  });

  // Default module setup
  const modules = Events.request("REQ_STARTER_MODULES")[0];
  for (const module of modules) {
    Events.emit("NEW_MODULE", module.name, module.code);
  }
};

export { setup };
