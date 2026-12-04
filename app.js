(() => {
  "use strict";

  const PROBLEMS = {
    two_sum: {
      title: "Two Sum (Hash Map)",
      ext: { Python: "solution.py", "C++": "solution.cpp", Java: "Solution.java", JavaScript: "solution.js", C: "solution.c" },
      code: {
        Python: `def two_sum(nums: list[int], target: int) -> list[int]:
\tseen = {}
\tfor i, num in enumerate(nums):
\t\tneed = target - num
\t\tif need in seen:
\t\t\treturn [seen[need], i]
\t\tseen[num] = i
\treturn []`,
        "C++": `#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
\tunordered_map<int, int> seen;
\tfor (int i = 0; i < (int)nums.size(); ++i) {
\t\tint need = target - nums[i];
\t\tif (seen.count(need)) return {seen[need], i};
\t\tseen[nums[i]] = i;
\t}
\treturn {};
}`,
        Java: `import java.util.*;

class Solution {
\tpublic int[] twoSum(int[] nums, int target) {
\t\tMap<Integer, Integer> seen = new HashMap<>();
\t\tfor (int i = 0; i < nums.length; i++) {
\t\t\tint need = target - nums[i];
\t\t\tif (seen.containsKey(need)) {
\t\t\t\treturn new int[] { seen.get(need), i };
\t\t\t}
\t\t\tseen.put(nums[i], i);
\t\t}
\t\treturn new int[0];
\t}
}`,
        JavaScript: `function twoSum(nums, target) {
\tconst seen = new Map();
\tfor (let i = 0; i < nums.length; i++) {
\t\tconst need = target - nums[i];
\t\tif (seen.has(need)) {
\t\t\treturn [seen.get(need), i];
\t\t}
\t\tseen.set(nums[i], i);
\t}
\treturn [];
}`,
        C: `#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
\tfor (int i = 0; i < numsSize; i++) {
\t\tfor (int j = i + 1; j < numsSize; j++) {
\t\t\tif (nums[i] + nums[j] == target) {
\t\t\t\tint* res = malloc(2 * sizeof(int));
\t\t\t\tres[0] = i; res[1] = j;
\t\t\t\t*returnSize = 2;
\t\t\t\treturn res;
\t\t\t}
\t\t}
\t}
\t*returnSize = 0;
\treturn NULL;
}`
      }
    },
    merge_intervals: {
      title: "Merge Intervals",
      ext: { Python: "merge.py", "C++": "merge.cpp", Java: "Merge.java", JavaScript: "merge.js", C: "merge.c" },
      code: {
        Python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
\tintervals.sort(key=lambda x: x[0])
\tmerged = [intervals[0]]
\tfor start, end in intervals[1:]:
\t\tif start <= merged[-1][1]:
\t\t\tmerged[-1][1] = max(merged[-1][1], end)
\t\telse:
\t\t\tmerged.append([start, end])
\treturn merged`,
        "C++": `vector<vector<int>> merge(vector<vector<int>>& intervals) {
\tsort(intervals.begin(), intervals.end());
\tvector<vector<int>> res{intervals[0]};
\tfor (size_t i = 1; i < intervals.size(); ++i) {
\t\tif (intervals[i][0] <= res.back()[1]) {
\t\t\tres.back()[1] = max(res.back()[1], intervals[i][1]);
\t\t} else {
\t\t\tres.push_back(intervals[i]);
\t\t}
\t}
\treturn res;
}`,
        Java: `public int[][] merge(int[][] intervals) {
\tArrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
\tList<int[]> res = new ArrayList<>();
\tres.add(intervals[0]);
\tfor (int i = 1; i < intervals.length; i++) {
\t\tint[] last = res.get(res.size() - 1);
\t\tif (intervals[i][0] <= last[1]) {
\t\t\tlast[1] = Math.max(last[1], intervals[i][1]);
\t\t} else {
\t\t\tres.add(intervals[i]);
\t\t}
\t}
\treturn res.toArray(new int[res.size()][]);
}`,
        JavaScript: `function merge(intervals) {
\tintervals.sort((a, b) => a[0] - b[0]);
\tconst res = [intervals[0]];
\tfor (let i = 1; i < intervals.length; i++) {
\t\tconst last = res[res.length - 1];
\t\tif (intervals[i][0] <= last[1]) {
\t\t\tlast[1] = Math.max(last[1], intervals[i][1]);
\t\t} else {
\t\t\tres.push(intervals[i]);
\t\t}
\t}
\treturn res;
}`,
        C: `/* Sort intervals by start, then merge overlapping ranges */
int cmp(const void* a, const void* b) {
\tconst int* ia = *(const int**)a;
\tconst int* ib = *(const int**)b;
\treturn ia[0] - ib[0];
}`
      }
    },
    binary_search: {
      title: "Binary Search",
      ext: { Python: "bsearch.py", "C++": "bsearch.cpp", Java: "BSearch.java", JavaScript: "bsearch.js", C: "bsearch.c" },
      code: {
        Python: `def search(nums: list[int], target: int) -> int:
\tlo, hi = 0, len(nums) - 1
\twhile lo <= hi:
\t\tmid = (lo + hi) // 2
\t\tif nums[mid] == target:
\t\t\treturn mid
\t\tif nums[mid] < target:
\t\t\tlo = mid + 1
\t\telse:
\t\t\thi = mid - 1
\treturn -1`,
        "C++": `int search(const vector<int>& nums, int target) {
\tint lo = 0, hi = (int)nums.size() - 1;
\twhile (lo <= hi) {
\t\tint mid = lo + (hi - lo) / 2;
\t\tif (nums[mid] == target) return mid;
\t\tif (nums[mid] < target) lo = mid + 1;
\t\telse hi = mid - 1;
\t}
\treturn -1;
}`,
        Java: `public int search(int[] nums, int target) {
\tint lo = 0, hi = nums.length - 1;
\twhile (lo <= hi) {
\t\tint mid = lo + (hi - lo) / 2;
\t\tif (nums[mid] == target) return mid;
\t\tif (nums[mid] < target) lo = mid + 1;
\t\telse hi = mid - 1;
\t}
\treturn -1;
}`,
        JavaScript: `function search(nums, target) {
\tlet lo = 0, hi = nums.length - 1;
\twhile (lo <= hi) {
\t\tconst mid = (lo + hi) >> 1;
\t\tif (nums[mid] === target) return mid;
\t\tif (nums[mid] < target) lo = mid + 1;
\t\telse hi = mid - 1;
\t}
\treturn -1;
}`,
        C: `int search(const int* nums, int n, int target) {
\tint lo = 0, hi = n - 1;
\twhile (lo <= hi) {
\t\tint mid = lo + (hi - lo) / 2;
\t\tif (nums[mid] == target) return mid;
\t\tif (nums[mid] < target) lo = mid + 1;
\t\telse hi = mid - 1;
\t}
\treturn -1;
}`
      }
    }
  };

  const HOTKEY_DETAILS = {
    F2: "F2 (RegisterHotKey): Captures the active virtual screen into memory and appends it to the screenshot queue. Ideal for long problem statements where you scroll down and capture 2-3 pages before solving.",
    F6: "F6 (Capture & Solve): If shots are queued via F2, sends all queued screenshots to Gemini 2.5 Flash; otherwise captures a fresh screenshot immediately. Maintains session context for follow-up solves.",
    F7: "F7 (Hide / Show): Toggles the CodeTyper window between visible and hidden in the Windows notification tray without unregistering any global hotkeys.",
    F8: "F8 (Start / Pause / Resume): Starts the configured countdown, then dispatches each character using Win32 SendInput (KEYEVENTF_UNICODE) with optional human jitter. Press again to pause or resume.",
    F9: "F9 (Stop Typing): Cleanly cancels the active worker thread and resets the typing state so you can reposition your cursor or switch files.",
    ESC: "Esc (Emergency Abort): Global abort hook that halts typing immediately from any focused application."
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  const toastEl = $("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`);
    } catch {
      showToast("Clipboard permission blocked — copy manually");
    }
  }

  // Mobile nav
  const menuToggle = $("menu-toggle");
  const navLinks = $("nav-links");
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Simulator state
  const simLang = $("sim-lang");
  const simProblem = $("sim-problem");
  const simDelay = $("sim-delay");
  const simDelayVal = $("sim-delay-val");
  const simWpm = $("sim-wpm");
  const simJitter = $("sim-jitter");
  const simCountdown = $("sim-countdown");
  const simIgnoreTabs = $("sim-ignore-tabs");
  const simStripSpaces = $("sim-strip-spaces");
  const simIdeAutoIndent = $("sim-ide-autoindent");
  const simHotkeysToggle = $("sim-hotkeys-toggle");

  const btnShot = $("btn-shot");
  const btnSolve = $("btn-solve");
  const btnStart = $("btn-start");
  const btnStop = $("btn-stop");
  const btnClear = $("btn-clear");
  const btnCopyCode = $("btn-copy-code");

  const shotsBadge = $("shots-badge");
  const statusBadge = $("status-badge");
  const ideFilename = $("ide-filename");
  const ideGutter = $("ide-gutter");
  const ideCode = $("ide-code");
  const ideProgress = $("ide-progress");
  const ideStats = $("ide-stats");

  let queuedShots = 0;
  let solvedSource = PROBLEMS.two_sum.code.Python;
  let preparedChars = [];
  let charIndex = 0;
  let typedBuffer = "";
  let typingState = "idle"; // idle | solving | countdown | typing | paused | stopped | done
  let timerId = null;
  let countdownId = null;
  let startTimeMs = 0;

  function resolveLang() {
    return simLang.value === "Auto" ? "Python" : simLang.value;
  }

  function updateSpeedReadout() {
    const ms = Number(simDelay.value);
    const cpm = Math.round(1000 / ms * 60);
    const wpm = Math.round(cpm / 5);
    simDelayVal.textContent = `${ms} ms`;
    simWpm.textContent = `~${wpm} WPM`;
  }

  function setStatus(state, label) {
    typingState = state;
    statusBadge.className = "status-badge";
    if (state === "solving" || state === "countdown") statusBadge.classList.add("solving");
    if (state === "typing") statusBadge.classList.add("typing");
    if (state === "paused") statusBadge.classList.add("paused");
    if (state === "stopped") statusBadge.classList.add("stopped");
    statusBadge.textContent = label;
    updateStartButtonLabel();
  }

  function updateStartButtonLabel() {
    if (typingState === "typing" || typingState === "countdown") {
      btnStart.textContent = "Pause (F8)";
    } else if (typingState === "paused") {
      btnStart.textContent = "Resume (F8)";
    } else {
      btnStart.textContent = "Start Typing (F8)";
    }
  }

  function renderEditor(text) {
    const lines = text.split("\n");
    ideGutter.textContent = lines.map((_, i) => i + 1).join("\n");
    ideCode.textContent = "";
    ideCode.appendChild(document.createTextNode(text));
    const cursor = document.createElement("span");
    cursor.className = "ide-cursor";
    ideCode.appendChild(cursor);

    const total = Math.max(preparedChars.length, 1);
    const pct = Math.min(100, Math.round((charIndex / total) * 100));
    ideProgress.style.width = `${pct}%`;

    const elapsedSec = startTimeMs ? ((Date.now() - startTimeMs) / 1000).toFixed(1) : "0.0";
    ideStats.textContent = `${charIndex} / ${preparedChars.length} chars (${pct}%) • ${elapsedSec}s`;

    const body = ideCode.parentElement;
    body.scrollTop = body.scrollHeight;
  }

  function preparePayload() {
    const raw = solvedSource.replace(/\t/g, "    ");
    const lines = raw.split("\n");
    const processedLines = lines.map((line, idx) => {
      if (idx === 0) return line;
      let out = line;
      if (simStripSpaces.checked) {
        out = out.replace(/^ +/, "");
      } else if (simIgnoreTabs.checked) {
        out = solvedSource.split("\n")[idx].replace(/^\t+/, "");
      }
      return out;
    });

    // If IDE auto-indent is ON and user didn't strip leading spaces, simulate double-indentation
    const finalText = processedLines.join("\n");
    preparedChars = Array.from(finalText);
  }

  function updateFilename() {
    const prob = PROBLEMS[simProblem.value];
    const lang = resolveLang();
    ideFilename.textContent = prob.ext[lang] || "solution.txt";
  }

  function loadCurrentProblem() {
    const prob = PROBLEMS[simProblem.value];
    const lang = resolveLang();
    solvedSource = prob.code[lang] || prob.code.Python;
    updateFilename();
    preparePayload();
  }

  function stopTyping(nextState = "stopped", label = "Stopped (F9)") {
    clearTimeout(timerId);
    clearInterval(countdownId);
    timerId = null;
    countdownId = null;
    setStatus(nextState, label);
  }

  function clearEditor() {
    stopTyping("idle", "Idle — Ready");
    charIndex = 0;
    typedBuffer = "";
    startTimeMs = 0;
    preparePayload();
    renderEditor("");
  }

  function getCurrentIndent(text) {
    const lastNl = text.lastIndexOf("\n");
    const currentLine = lastNl === -1 ? text : text.slice(lastNl + 1);
    const match = currentLine.match(/^[ \t]*/);
    return match ? match[0] : "";
  }

  function scheduleNextChar() {
    if (typingState !== "typing") return;
    if (charIndex >= preparedChars.length) {
      stopTyping("done", "Done");
      showToast("Auto-typing complete");
      return;
    }

    const ch = preparedChars[charIndex++];
    if (ch === "\n" && simIdeAutoIndent.checked) {
      const prevIndent = getCurrentIndent(typedBuffer);
      const trimmedPrevLine = typedBuffer.split("\n").pop().trim();
      const extra = /[:{]$/.test(trimmedPrevLine) ? "    " : "";
      typedBuffer += "\n" + prevIndent + extra;
    } else {
      typedBuffer += ch;
    }

    renderEditor(typedBuffer);

    const base = Number(simDelay.value);
    const delay = simJitter.checked
      ? Math.max(2, Math.round(base * (0.65 + Math.random() * 0.75)))
      : base;

    timerId = setTimeout(scheduleNextChar, delay);
  }

  function beginTypingLoop() {
    if (!startTimeMs) startTimeMs = Date.now();
    setStatus("typing", "Typing via SendInput");
    scheduleNextChar();
  }

  function handleStartPause() {
    if (typingState === "solving") return;

    if (typingState === "typing") {
      clearTimeout(timerId);
      setStatus("paused", "Paused (F8)");
      return;
    }

    if (typingState === "countdown") {
      clearInterval(countdownId);
      setStatus("paused", "Paused (F8)");
      return;
    }

    if (typingState === "paused") {
      beginTypingLoop();
      return;
    }

    // Fresh start or restart after done/stopped
    if (charIndex >= preparedChars.length || typingState === "done" || typingState === "stopped") {
      charIndex = 0;
      typedBuffer = "";
      startTimeMs = 0;
    }
    preparePayload();

    let remaining = Number(simCountdown.value);
    if (remaining <= 0) {
      beginTypingLoop();
      return;
    }

    setStatus("countdown", `Starting in ${remaining}s...`);
    countdownId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(countdownId);
        countdownId = null;
        beginTypingLoop();
      } else {
        setStatus("countdown", `Starting in ${remaining}s...`);
      }
    }, 1000);
  }

  function handleAddShot() {
    queuedShots += 1;
    shotsBadge.textContent = `Shots: ${queuedShots}`;
    showToast(`Queued screenshot #${queuedShots} (F2)`);
  }

  function handleCaptureAndSolve() {
    if (typingState === "typing" || typingState === "countdown") {
      stopTyping("idle", "Idle — Ready");
    }
    const usedShots = queuedShots || 1;
    queuedShots = 0;
    shotsBadge.textContent = "Shots: 0";
    setStatus("solving", `Solving ${usedShots} shot${usedShots > 1 ? "s" : ""} with Gemini 2.5 Flash...`);

    setTimeout(() => {
      loadCurrentProblem();
      charIndex = 0;
      typedBuffer = "";
      startTimeMs = 0;
      setStatus("idle", "Solution Ready — Press F8");
      renderEditor("");
      showToast(`Solved (${PROBLEMS[simProblem.value].title})`);
    }, 650);
  }

  simDelay.addEventListener("input", updateSpeedReadout);
  simLang.addEventListener("change", () => {
    loadCurrentProblem();
    renderEditor(typedBuffer);
  });
  simProblem.addEventListener("change", () => {
    loadCurrentProblem();
    clearEditor();
  });
  [simIgnoreTabs, simStripSpaces].forEach((el) =>
    el.addEventListener("change", () => {
      if (typingState === "idle") preparePayload();
    })
  );

  btnShot.addEventListener("click", handleAddShot);
  btnSolve.addEventListener("click", handleCaptureAndSolve);
  btnStart.addEventListener("click", handleStartPause);
  btnStop.addEventListener("click", () => stopTyping("stopped", "Stopped (F9)"));
  btnClear.addEventListener("click", clearEditor);
  btnCopyCode.addEventListener("click", () => copyText(solvedSource.replace(/\t/g, "    "), "solution code"));

  // Optional keyboard hotkeys in sandbox
  document.addEventListener("keydown", (e) => {
    if (!simHotkeysToggle.checked) return;
    const key = e.key.toUpperCase();
    if (["F2", "F6", "F8", "F9", "ESCAPE"].includes(key)) {
      e.preventDefault();
      if (key === "F2") handleAddShot();
      else if (key === "F6") handleCaptureAndSolve();
      else if (key === "F8") handleStartPause();
      else if (key === "F9" || key === "ESCAPE") stopTyping("stopped", `Aborted (${e.key})`);
    }
  });

  // Hotkey interactive inspector
  const hotkeyItems = document.querySelectorAll(".hotkey-item");
  const hotkeyDetail = $("hotkey-detail");
  hotkeyItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      hotkeyItems.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const key = btn.dataset.key;
      hotkeyDetail.textContent = HOTKEY_DETAILS[key] || "";
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.label || "text");
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Init
  updateSpeedReadout();
  loadCurrentProblem();
  renderEditor("");
})();
