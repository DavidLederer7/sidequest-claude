import {
  McpServer
} from "./shared-L6PR6PF5.mjs";
import {
  K3,
  N3,
  p
} from "./shared-SSLBBRHB.mjs";
import "./shared-XDLDJJKT.mjs";
import "./shared-3M6IWPEP.mjs";
import "./shared-UEA5ZIDD.mjs";
import "./shared-YE5YIP4O.mjs";
import "./shared-XNFJ53DP.mjs";
import "./shared-R4UIGWAJ.mjs";
import "./shared-PNSUV4BT.mjs";
import {
  JSONRPCMessageSchema
} from "./shared-M26TQMPZ.mjs";
import "./shared-TOSAB6AX.mjs";
import {
  external_exports
} from "./shared-GVGF5P5Z.mjs";
import "./shared-S4TECU4A.mjs";
import "./shared-V7ZS5NPA.mjs";
import "./shared-NKC32LOT.mjs";
import "./shared-MWPJ42FB.mjs";
import "./shared-T5KNVZUT.mjs";
import "./shared-OFYBAI5O.mjs";
import "./shared-4DIQLZ6Q.mjs";
import "./shared-KYYNOOZH.mjs";
import "./shared-2LZ6CDGQ.mjs";
import "./shared-7DXKX2WA.mjs";
import "./shared-NNGEPZCW.mjs";
import "./shared-T72V6KN6.mjs";
import "./shared-4VMDAMQB.mjs";
import "./shared-HOVE3QLY.mjs";
import "./shared-FXW4N35E.mjs";
import "./shared-5NVWWQ57.mjs";
import "./shared-NOQRJKZM.mjs";
import "./shared-T4HZTVCT.mjs";
import "./shared-URRWNDR7.mjs";
import "./shared-3DHXB55E.mjs";
import "./shared-R4KUH2RM.mjs";
import "./shared-BOZJO3PI.mjs";
import "./shared-QXQ6KQOI.mjs";
import "./shared-ZUASGEDZ.mjs";
import "./shared-XFGEIDGH.mjs";
import "./shared-E3SXAYKO.mjs";
import "./shared-6IGJ233H.mjs";
import "./shared-CX6BCTOY.mjs";
import "./shared-CID7PNPN.mjs";
import "./shared-VSSU6IKM.mjs";
import "./shared-J62GFSDM.mjs";
import "./shared-CEPLR566.mjs";
import "./shared-3G3WU7BH.mjs";
import "./shared-Q3XDGXRI.mjs";
import "./shared-PSVM2W4B.mjs";
import "./shared-LZ43MEEP.mjs";
import "./shared-64HPXNQ4.mjs";
import "./shared-I7QZLQQO.mjs";
import "./shared-WOIX5M6R.mjs";
import "./shared-4Y2TFMUK.mjs";
import "./shared-PEN2ICYL.mjs";
import "./shared-VVN2FUXE.mjs";
import "./shared-73IMHMDF.mjs";
import "./shared-SZRARV4N.mjs";
import "./shared-GM6RVIPN.mjs";
import "./shared-AD2BSCS5.mjs";
import "./shared-LYHHZETZ.mjs";
import "./shared-NDE6N3ZS.mjs";
import "./shared-STQINMLD.mjs";
import "./shared-QYGMAFOL.mjs";
import "./shared-AMYKOZD6.mjs";
import "./shared-NC53GAZC.mjs";
import "./shared-RP7QHV4Z.mjs";
import "./shared-4CJAJZNE.mjs";
import "./shared-TSWAQCBX.mjs";
import "./shared-W6YIRREF.mjs";
import "./shared-RLKSVPH3.mjs";
import "./shared-YE2CHGB6.mjs";
import "./shared-37VTOWNC.mjs";
import "./shared-ER5YYUVF.mjs";
import "./shared-7WOQ6SQ6.mjs";
import "./shared-P6TDY3ED.mjs";
import "./shared-JQPL2HVE.mjs";
import "./shared-M42P2DOX.mjs";
import "./shared-44MP7YAL.mjs";
import "./shared-2RV4PUIP.mjs";
import "./shared-4JZRW6AL.mjs";
import "./shared-K53LXUJ6.mjs";
import "./shared-AHF2GJIZ.mjs";
import "./shared-D6QJIYCZ.mjs";
import "./shared-UMBPWFKX.mjs";
import "./shared-DJPK7O4M.mjs";
import "./shared-3OCKJH4I.mjs";
import "./shared-X7DINFZC.mjs";
import "./shared-3T5DY5FQ.mjs";
import "./shared-DVBXTLPB.mjs";
import "./shared-U5YE7T4S.mjs";
import "./shared-IV6GNAZF.mjs";
import "./shared-QMBASAPX.mjs";
import "./shared-HHCBSOCX.mjs";

// server.ts
import { pathToFileURL } from "node:url";
import { readFileSync as readFileSync3, realpathSync } from "node:fs";

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/stdio.js
import process2 from "node:process";

// node_modules/@modelcontextprotocol/sdk/dist/esm/shared/stdio.js
var STDIO_DEFAULT_MAX_BUFFER_SIZE = 10 * 1024 * 1024;
var ReadBuffer = class {
  constructor(options) {
    this._maxBufferSize = options?.maxBufferSize ?? STDIO_DEFAULT_MAX_BUFFER_SIZE;
  }
  append(chunk) {
    const newSize = (this._buffer?.length ?? 0) + chunk.length;
    if (newSize > this._maxBufferSize) {
      this.clear();
      throw new Error(`ReadBuffer exceeded maximum size of ${this._maxBufferSize} bytes`);
    }
    this._buffer = this._buffer ? Buffer.concat([this._buffer, chunk]) : chunk;
  }
  readMessage() {
    if (!this._buffer) {
      return null;
    }
    const index = this._buffer.indexOf("\n");
    if (index === -1) {
      return null;
    }
    const line = this._buffer.toString("utf8", 0, index).replace(/\r$/, "");
    this._buffer = this._buffer.subarray(index + 1);
    return deserializeMessage(line);
  }
  clear() {
    this._buffer = void 0;
  }
};
function deserializeMessage(line) {
  return JSONRPCMessageSchema.parse(JSON.parse(line));
}
function serializeMessage(message) {
  return JSON.stringify(message) + "\n";
}

// node_modules/@modelcontextprotocol/sdk/dist/esm/server/stdio.js
var StdioServerTransport = class {
  constructor(_stdin = process2.stdin, _stdout = process2.stdout, options) {
    this._stdin = _stdin;
    this._stdout = _stdout;
    this._started = false;
    this._ondata = (chunk) => {
      try {
        this._readBuffer.append(chunk);
        this.processReadBuffer();
      } catch (error) {
        this.onerror?.(error);
        this.close().catch(() => {
        });
      }
    };
    this._onerror = (error) => {
      this.onerror?.(error);
    };
    this._readBuffer = new ReadBuffer({ maxBufferSize: options?.maxBufferSize });
  }
  /**
   * Starts listening for messages on stdin.
   */
  async start() {
    if (this._started) {
      throw new Error("StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.");
    }
    this._started = true;
    this._stdin.on("data", this._ondata);
    this._stdin.on("error", this._onerror);
  }
  processReadBuffer() {
    while (true) {
      try {
        const message = this._readBuffer.readMessage();
        if (message === null) {
          break;
        }
        this.onmessage?.(message);
      } catch (error) {
        this.onerror?.(error);
      }
    }
  }
  async close() {
    this._stdin.off("data", this._ondata);
    this._stdin.off("error", this._onerror);
    const remainingDataListeners = this._stdin.listenerCount("data");
    if (remainingDataListeners === 0) {
      this._stdin.pause();
    }
    this._readBuffer.clear();
    this.onclose?.();
  }
  send(message) {
    return new Promise((resolve) => {
      const json = serializeMessage(message);
      if (this._stdout.write(json)) {
        resolve();
      } else {
        this._stdout.once("drain", resolve);
      }
    });
  }
};

// ../../plugins/sidequest/lib/escape-puzzles.mjs
var ESCAPE_PUZZLES = [
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 3 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 }
    ],
    start: [2, 1, 4, 0, 1, 3, 0, 2, 4, 4, 0],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 }
    ],
    start: [0, 2, 1, 4, 2, 2, 4, 4, 3, 0, 4],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 1, size: 3 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 4, 1, 1, 2, 1, 2, 4, 2, 4, 2, 1],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 3 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 3 },
      { id: "H", axis: "v", fixed: 0, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 3, 0, 0, 2, 3, 4, 0, 3, 4, 1],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 1, 1, 3, 0, 4, 3, 1, 3, 1],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 3 }
    ],
    start: [0, 1, 2, 0, 3, 0, 3, 2, 2, 1],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 3 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 3 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 0, 2, 2, 1, 2, 3, 3, 4, 0, 0, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 3 },
      { id: "H", axis: "v", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 3 }
    ],
    start: [1, 4, 4, 2, 2, 1, 1, 1, 0, 0, 2, 3],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 3 },
      { id: "J", axis: "v", fixed: 4, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 2, 3, 0, 0, 3, 3, 0, 2, 2, 1, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 2, 0, 4, 4, 2, 4, 4, 2, 4],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 3 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 3, 2, 1, 4, 3, 2, 3, 0, 3, 2],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 3, size: 3 },
      { id: "H", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 4, 2, 1, 1, 1, 1, 2, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 3 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 3 }
    ],
    start: [0, 3, 4, 3, 0, 0, 1, 1, 4, 1, 1, 3],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 3 },
      { id: "J", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 1, 0, 1, 3, 1, 4, 0, 2, 0, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 3 },
      { id: "K", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 2, 0, 4, 0, 2, 1, 1, 4, 2, 1, 1],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 2, 3, 0, 2, 3, 3, 2, 1, 3, 0, 3],
    par: 15
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 1, 0, 0, 3, 2, 0, 2, 4, 3, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 2, 2, 1, 3, 4, 1, 2, 4, 3, 2, 0],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 1, size: 2 }
    ],
    start: [0, 2, 2, 2, 2, 0, 0, 4, 4, 4, 2, 0],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 1, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 4, 2, 0, 2, 0, 1, 1, 4, 3, 2, 2],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 1, size: 3 }
    ],
    start: [1, 3, 2, 2, 2, 4, 4, 1, 4, 3, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 3 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 2, 3, 0, 3, 3, 1, 3, 1, 2, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 3 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 1, 2, 3, 0, 3, 3, 1],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 3 },
      { id: "H", axis: "h", fixed: 0, size: 3 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 }
    ],
    start: [2, 1, 3, 4, 3, 3, 2, 2, 0, 1, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 2, 2, 1, 1, 2, 4, 4, 4, 2, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 2, 3, 0, 4, 0, 1, 4, 0, 3, 3, 2],
    par: 14
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 3 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 3 }
    ],
    start: [0, 2, 1, 2, 0, 0, 2, 3, 0, 1, 0, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 3 }
    ],
    start: [0, 0, 2, 0, 4, 0, 1, 2, 0, 0],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 0, 2, 2, 2, 4, 1, 1, 0, 0, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 3 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 }
    ],
    start: [2, 1, 0, 4, 2, 2, 4, 3, 1],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 1, 1, 3, 1, 0, 1, 2, 0, 0, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 3 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [1, 0, 2, 1, 0, 3, 1, 0, 1, 4, 3, 4],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 3 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 3 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 3, 3, 4, 0, 3, 3, 3, 2, 3],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 1, 2, 4, 2, 3, 0, 2, 2, 2, 4, 4],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 3 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 0, 1, 4, 0, 3, 1, 3, 1],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 3 },
      { id: "K", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 1, 2, 4, 0, 3, 1, 4, 0, 0, 1, 3],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 3 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 3 },
      { id: "I", axis: "h", fixed: 4, size: 2 }
    ],
    start: [1, 1, 1, 3, 4, 3, 1, 2, 0, 3],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 3 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 3 },
      { id: "H", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 2, 3, 3, 1, 0, 3, 1, 1],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 3 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 3 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 2, 1, 0, 3, 0, 0, 4, 2, 2, 3],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 2, 0, 2, 1, 3, 0, 4, 1, 3, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 3 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 3 }
    ],
    start: [0, 2, 0, 1, 2, 0, 0, 0, 1, 0, 1],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "v", fixed: 1, size: 3 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 1, 0, 4, 3, 3, 0, 4, 3, 2],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "v", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 3 },
      { id: "K", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 1, 4, 1, 0, 4, 0, 2, 2, 3, 1, 4],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 2, 0, 3, 2, 3, 3, 3, 2, 1, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 1, size: 2 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 3 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 1, 4, 0, 4, 2, 1, 4, 1, 2, 4, 2],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 3 },
      { id: "C", axis: "v", fixed: 3, size: 3 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 3 },
      { id: "H", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 4, 3, 3, 2, 0, 4, 3, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 2, 3, 2, 1, 3, 3, 3, 2, 0, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 3 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 2, 1, 2, 4, 0, 0, 2, 2, 2, 3, 4],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 3, 4, 1, 4, 4, 4, 1, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 3 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 }
    ],
    start: [1, 0, 3, 1, 2, 4, 2, 0, 2],
    par: 13
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 3 },
      { id: "H", axis: "h", fixed: 4, size: 3 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 4, 4, 1, 1, 3, 3, 1, 1, 0, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 3 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 0, 2, 2, 1, 2, 4, 2, 4, 3, 2, 4],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 0, size: 3 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 3, 1, 3, 1, 1, 0, 2, 2, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 3, 2, 0, 3, 4, 0, 1, 0, 0],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 3 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 0, 4, 1, 0, 1, 4, 2, 2, 1, 4, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 1, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 3 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 2, 1, 1, 2, 4, 3, 4, 0, 2, 4, 2],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 0, 0, 2, 1, 3, 1, 3, 1, 4, 1],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 3 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 3, 1, 0, 4, 0, 4, 4, 4, 2, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 4, 1, 4, 4, 2, 0, 0, 0, 0, 3],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 3 },
      { id: "C", axis: "h", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 2, 0, 2, 4, 4, 2, 1, 4, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 3, 1, 3, 2, 3, 3, 0, 0, 2, 3, 2],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 }
    ],
    start: [1, 3, 0, 2, 1, 1, 2, 2, 4],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 3 }
    ],
    start: [0, 3, 2, 3, 1, 4, 3, 1, 2, 1, 4, 1],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 0, 1, 3, 0, 1, 1, 4, 0, 0],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 3 },
      { id: "H", axis: "h", fixed: 0, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 4, size: 2 }
    ],
    start: [1, 1, 0, 0, 2, 0, 0, 2, 1, 0, 2, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 3 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 3 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 1, 2, 0, 3, 1, 0, 2, 1, 0, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 2, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 2, 1, 3, 3, 1, 1, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 3 },
      { id: "E", axis: "h", fixed: 1, size: 3 },
      { id: "F", axis: "v", fixed: 0, size: 3 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 4, 3, 1, 2, 1, 0, 1, 3, 3, 2, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 3, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 0, 2, 1, 0, 2, 4, 3, 1, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 3 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 3, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 1, 2, 2, 4, 1, 3, 1, 0, 3, 3],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 0, 3, 0, 4, 0, 4, 1, 0],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 3, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 3 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 0, 4, 0, 0, 1, 3, 2, 3, 0],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 3 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 3, 4, 0, 0, 2, 0, 2, 1, 4, 0],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 3 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 3, 2, 0, 2, 1, 2, 4, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 3 },
      { id: "C", axis: "v", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 3, 2, 3, 2, 3, 3, 1, 3, 4, 2, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 3 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 3, 2, 0, 3, 2, 0, 1, 0, 4, 1, 0],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 3 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 3 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 3, 3, 0, 4, 0, 1, 2],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 3, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 3, 2, 2, 1, 2, 0, 2, 3, 4, 2],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 3 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 3, 4, 0, 0, 3, 2, 1, 2, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 0, 3, 4, 2, 1, 2, 0, 3, 4, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 2, 2, 4, 0, 1, 2, 2, 0, 1, 3, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 3 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 1, 0, 3, 3, 1, 1, 0, 2, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 2, 0, 0, 3, 2, 3, 1, 0, 3, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 1, size: 2 }
    ],
    start: [1, 0, 4, 2, 3, 3, 0, 1, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 3 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 }
    ],
    start: [0, 3, 2, 4, 2, 0, 2, 0, 1, 2, 4, 0],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 3 }
    ],
    start: [2, 4, 1, 4, 0, 1, 3, 1, 3],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 3 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 4, 0, 3, 1, 0, 1, 1, 2, 2, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 3 },
      { id: "B", axis: "v", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 3 },
      { id: "I", axis: "h", fixed: 3, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 4, 2, 0, 0, 0, 2, 0, 0],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 5, size: 3 },
      { id: "K", axis: "v", fixed: 0, size: 2 }
    ],
    start: [2, 3, 2, 1, 3, 2, 0, 2, 0, 3, 1, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 2, size: 3 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 3 }
    ],
    start: [0, 2, 3, 1, 4, 3, 4, 2, 0, 3],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 1, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 }
    ],
    start: [2, 4, 0, 0, 0, 1, 0, 1, 4, 4, 3],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 3 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 3 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 4, size: 2 }
    ],
    start: [1, 0, 1, 3, 2, 1, 3, 4, 2, 3, 2],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 3 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 4, size: 3 },
      { id: "K", axis: "h", fixed: 0, size: 2 }
    ],
    start: [2, 1, 3, 1, 1, 2, 2, 3, 2, 3, 1, 3],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 3 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 }
    ],
    start: [1, 2, 1, 3, 3, 2, 1, 1, 2, 1, 4, 1],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 0, 3, 2, 1, 0, 2, 2, 4],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 5, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 0, size: 3 }
    ],
    start: [2, 0, 4, 4, 2, 0, 4, 3, 1, 2, 2, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 3 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 3 },
      { id: "D", axis: "v", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 2, 1, 2, 1, 4, 1, 2, 3, 0],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 3 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 2, 0, 1, 4, 0, 3, 0, 4, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 1, 2, 4, 2, 0, 0, 3, 2, 3, 1],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 }
    ],
    start: [1, 4, 1, 4, 0, 2, 4, 2, 1, 2],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "v", fixed: 3, size: 3 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 3 },
      { id: "H", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 1, 0, 1, 0, 4, 4, 1, 3],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 1, size: 3 },
      { id: "K", axis: "h", fixed: 0, size: 3 }
    ],
    start: [0, 0, 1, 0, 1, 2, 2, 2, 2, 3, 3, 2],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 4, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 }
    ],
    start: [1, 0, 2, 4, 0, 2, 3, 4, 4, 3, 2, 0],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 1, 4, 2, 1, 1, 0, 2, 3],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "v", fixed: 1, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 4, size: 3 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 2, 2, 0, 1, 4, 1, 1, 1, 3, 3, 1],
    par: 10
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 }
    ],
    start: [1, 4, 4, 3, 0, 4, 3, 4, 0, 0, 2],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 2 },
      { id: "D", axis: "h", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 2, 4, 4, 0, 0, 2, 3, 2, 0, 0],
    par: 16
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 3 },
      { id: "E", axis: "v", fixed: 1, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 3 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 }
    ],
    start: [1, 3, 0, 4, 0, 0, 3, 2, 1, 4, 3],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 3 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "h", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 }
    ],
    start: [2, 4, 1, 2, 3, 0, 1, 3, 2, 4, 4],
    par: 7
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 2, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 2, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 2, 1, 0, 1, 3, 0, 0, 4, 2],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 4, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 3 },
      { id: "D", axis: "v", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 3 },
      { id: "F", axis: "h", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 1, size: 2 }
    ],
    start: [0, 0, 3, 2, 4, 1, 2, 1, 2, 3, 4, 0],
    par: 16
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 3 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "v", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 3, size: 3 }
    ],
    start: [0, 1, 2, 4, 0, 0, 1, 4, 4, 3, 0],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "h", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 2, 4, 2, 1, 2, 1, 3, 0, 3, 2],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 }
    ],
    start: [0, 4, 0, 2, 2, 0, 2, 0, 4, 3],
    par: 12
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 5, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 4, size: 3 },
      { id: "G", axis: "v", fixed: 2, size: 3 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "v", fixed: 0, size: 2 },
      { id: "J", axis: "h", fixed: 4, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 3, 1, 4, 3, 3, 2, 0, 0, 0, 0, 0],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "h", fixed: 5, size: 2 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 2 },
      { id: "E", axis: "v", fixed: 0, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "v", fixed: 4, size: 3 },
      { id: "H", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 4, 1, 3, 1, 4, 0, 1, 0],
    par: 8
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 2, size: 3 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "h", fixed: 4, size: 2 }
    ],
    start: [0, 3, 4, 1, 3, 1, 3, 0, 4, 1],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 3 },
      { id: "C", axis: "h", fixed: 1, size: 2 },
      { id: "D", axis: "h", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 3 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "v", fixed: 0, size: 2 },
      { id: "J", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 0, 0, 3, 3, 1, 3, 4, 2, 0, 1],
    par: 9
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "h", fixed: 5, size: 2 },
      { id: "D", axis: "h", fixed: 1, size: 2 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 1, size: 2 },
      { id: "H", axis: "v", fixed: 4, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "h", fixed: 3, size: 2 }
    ],
    start: [1, 4, 2, 2, 1, 0, 2, 4, 0, 4, 1],
    par: 11
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 5, size: 3 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 2 },
      { id: "D", axis: "v", fixed: 3, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 }
    ],
    start: [0, 2, 2, 0, 1, 1, 4, 1, 0],
    par: 9
  }
];

// ../../plugins/sidequest/lib/escape-hard-puzzles.mjs
var HARD_PUZZLES = [
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 1, 2, 4, 2, 0, 0, 2, 1, 4, 3, 0],
    par: 35
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 1, 2, 3, 4, 0, 0, 2, 2, 4, 1, 0],
    par: 31
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 0, 1, 3, 3, 3, 0, 2, 2, 4, 1, 0],
    par: 27
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 2, 4, 2, 1, 0, 2, 0, 1, 3, 0],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 3, 2, 4, 0, 0, 4, 2, 2, 3, 0],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 1, 0, 3, 2, 3, 0, 2, 1, 3, 4, 0],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 0, 0, 4, 2, 4, 0, 2, 0, 3, 4, 0],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 2, 3, 4, 0, 1, 2, 0, 1, 3, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [2, 1, 2, 3, 3, 4, 1, 2, 1, 4, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 0, size: 3 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 5, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 4, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "v", fixed: 1, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 0, 2, 3, 3, 3, 1, 2, 2, 4, 3, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 4, 3, 1, 3, 4, 1, 1, 0, 2],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 3, 2, 0, 3, 4, 0, 1, 0, 2],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 2, 3, 1, 3, 4, 1, 1, 0, 2],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 2, 1, 3, 3, 1, 3, 4, 0, 1, 0, 1],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 3, 2, 0, 3, 4, 3, 1, 0, 2],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 3, 1, 1, 3, 0, 3, 3, 1, 1, 0, 1],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 1, 1, 2, 2, 1, 3, 4, 2, 1, 0, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 2, 1, 4, 2, 1, 3, 3, 2, 1, 0, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 2, 1, 4, 2, 0, 3, 3, 2, 1, 0, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 2, size: 2 },
      { id: "C", axis: "v", fixed: 5, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "h", fixed: 0, size: 3 },
      { id: "G", axis: "h", fixed: 1, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 }
    ],
    start: [0, 3, 1, 2, 2, 0, 3, 3, 0, 1, 0, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 1, 0, 0, 3, 4, 1, 1, 0, 3],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 1, 0, 0, 3, 4, 1, 0, 0, 3],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 4, 1, 1, 0, 0, 3, 4, 1, 1, 0, 3],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 1, 0, 0, 4, 4, 1, 1, 0, 3],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 0, 0, 0, 3, 4, 1, 0, 0, 3],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 1, 0, 0, 3, 4, 0, 0, 0, 3],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 4, 1, 0, 0, 0, 4, 4, 1, 2, 0, 3],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 4, 1, 1, 0, 0, 4, 4, 0, 2, 0, 3],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 2, 1, 1, 0, 1, 4, 4, 1, 1, 0, 4],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "v", fixed: 1, size: 2 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 3, size: 3 },
      { id: "F", axis: "h", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 4, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 3 },
      { id: "I", axis: "h", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 1, 1, 0, 0, 0, 4, 4, 1, 1, 0, 3],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 1, size: 3 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "v", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 5, size: 3 },
      { id: "G", axis: "v", fixed: 0, size: 2 },
      { id: "H", axis: "h", fixed: 1, size: 2 },
      { id: "I", axis: "h", fixed: 0, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 0, 0, 2, 2, 2, 0, 4, 1, 3, 4],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 0, 4, 0, 4, 1, 4, 2, 2, 4, 4, 2],
    par: 34
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 1, 2, 1, 4, 0, 2, 0, 3, 4, 3, 2],
    par: 30
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 0, 2, 1, 4, 0, 2, 0, 4, 4, 4, 2],
    par: 29
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [1, 2, 1, 1, 4, 0, 3, 0, 4, 4, 3, 2],
    par: 28
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 0, 0, 1, 4, 0, 4, 0, 4, 4, 4, 2],
    par: 27
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 0, 0, 4, 0, 3, 1, 3, 4, 2, 2],
    par: 27
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 0, 0, 0, 4, 0, 4, 1, 2, 4, 1, 2],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 0, 1, 4, 0, 2, 1, 4, 4, 1, 2],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 2, 0, 0, 4, 0, 3, 0, 4, 3, 3, 2],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 3, size: 2 },
      { id: "D", axis: "v", fixed: 4, size: 2 },
      { id: "E", axis: "h", fixed: 4, size: 3 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 4, size: 2 }
    ],
    start: [0, 1, 0, 0, 4, 0, 3, 2, 4, 4, 1, 2],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 2, 0, 3, 2, 2, 2, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 2, 0, 3, 2, 1, 2, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 0, 0, 3, 2, 1, 2, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 1, 1, 3, 2, 0, 3, 2, 2, 2, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 1, 1, 3, 0, 0, 3, 2, 2, 2, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 2, 0, 3, 2, 2, 1, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 2, 0, 3, 2, 1, 1, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 1, 1, 3, 0, 0, 3, 2, 1, 1, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 1, 1, 3, 2, 0, 3, 2, 2, 1, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 4, size: 3 },
      { id: "B", axis: "v", fixed: 0, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 3 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "v", fixed: 0, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 1, 1, 3, 0, 0, 3, 2, 2, 1, 4, 0],
    par: 24
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 4, 0, 1, 4, 4, 4, 2, 2, 2, 2, 0],
    par: 35
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 2, 1, 0, 3, 4, 4, 3, 0, 2, 1, 1],
    par: 30
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 2, 1, 0, 3, 4, 4, 4, 0, 2, 1, 1],
    par: 29
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 0, 1, 0, 4, 4, 4, 3, 1, 2, 1, 1],
    par: 28
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [2, 0, 0, 0, 4, 4, 4, 3, 0, 2, 0, 0],
    par: 28
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 0, 1, 0, 4, 4, 4, 4, 0, 2, 1, 1],
    par: 27
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 0, 1, 0, 4, 4, 4, 4, 0, 2, 0, 2],
    par: 27
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 0, 1, 0, 2, 4, 4, 4, 1, 2, 1, 2],
    par: 26
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 0, 0, 0, 1, 4, 4, 4, 1, 2, 1, 1],
    par: 25
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "h", fixed: 1, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 2, size: 2 },
      { id: "I", axis: "v", fixed: 4, size: 2 },
      { id: "J", axis: "h", fixed: 5, size: 2 },
      { id: "K", axis: "v", fixed: 3, size: 2 }
    ],
    start: [0, 0, 0, 0, 1, 4, 4, 4, 1, 2, 1, 2],
    par: 24
  }
];

// ../../plugins/sidequest/lib/escape-impossible-puzzles.mjs
var IMPOSSIBLE_PUZZLES = [
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 2, 4, 1, 0, 0, 0],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 4, 4, 2, 4, 1, 0, 0, 0],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 2, 4, 1, 0, 0, 0],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 3, 4, 0, 4, 1, 0, 0, 0],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 1, 4, 1, 0, 0, 0],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 2, 4, 1, 0, 0, 1],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 4, 4, 2, 4, 1, 0, 0, 1],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 1, 4, 1, 0, 0, 0],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 2, 4, 1, 0, 0, 1],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 3, 4, 0, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 1, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 4, 4, 1, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 3, 1, 4, 4, 2, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 1, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 3, 1, 3, 4, 2, 4, 1, 0, 0, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 3, 1, 3, 4, 0, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 3, 1, 4, 4, 1, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 3, 1, 4, 4, 1, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 2, 4, 1, 1, 1, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 2, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 3, 1, 3, 4, 1, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 2, 4, 1, 0, 0, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 0, 4, 1, 1, 1, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 1, 4, 1, 1, 2, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 1, 4, 1, 0, 0, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 2, 4, 1, 1, 0, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 1, 4, 1, 0, 0, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 2, 4, 1, 1, 0, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 2, 4, 2, 4, 1, 1, 0, 1],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 1, 4, 1, 1, 0, 1],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 2, 4, 0, 4, 1, 1, 0, 1],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "v", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 3, size: 3 },
      { id: "J", axis: "v", fixed: 2, size: 2 },
      { id: "K", axis: "h", fixed: 0, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 0, 2, 4, 2, 4, 1, 1, 0, 1],
    par: 40
  }
];

// ../../plugins/sidequest/lib/escape-impossible-variety.mjs
var IMPOSSIBLE_VARIETY = [
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 4, 1, 0, 0, 0, 2],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 2, 3, 0, 1, 4, 4, 3, 0, 4, 2, 0, 2],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 3 },
      { id: "L", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 0, 4, 0, 4, 2, 4, 3, 0, 4, 1, 2, 2],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 4, 1, 0, 0, 1, 1],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 0, 4, 2, 4, 2, 1, 1, 2, 1, 4],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 3 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 3, 0, 1, 4, 3, 0, 4, 2, 0, 2, 2, 2],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 3 }
    ],
    start: [0, 0, 4, 2, 2, 2, 0, 2, 4, 2, 0, 2, 0],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 },
      { id: "L", axis: "h", fixed: 1, size: 2 }
    ],
    start: [0, 3, 4, 2, 4, 0, 1, 0, 2, 2, 4, 1, 0],
    par: 46
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [1, 0, 4, 2, 1, 3, 4, 4, 1, 0, 0, 0, 0],
    par: 45
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 2, 3, 0, 1, 4, 3, 3, 0, 4, 2, 0, 2],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 3 },
      { id: "L", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 0, 4, 1, 3, 2, 4, 2, 0, 4, 0, 2, 1],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [0, 0, 4, 3, 1, 4, 4, 4, 1, 1, 1, 1, 1],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 1, 3, 2, 4, 2, 1, 2, 1, 1, 4],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 3 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 3, 0, 1, 4, 4, 0, 4, 2, 0, 2, 2, 2],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 3 }
    ],
    start: [0, 0, 4, 2, 3, 2, 0, 2, 4, 3, 0, 2, 0],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 },
      { id: "L", axis: "h", fixed: 1, size: 2 }
    ],
    start: [1, 2, 4, 0, 4, 0, 1, 1, 3, 2, 4, 1, 0],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [2, 0, 4, 3, 1, 3, 4, 4, 1, 0, 0, 1, 1],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 3, size: 2 }
    ],
    start: [1, 2, 3, 0, 1, 4, 2, 3, 0, 4, 2, 0, 2],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 3 },
      { id: "L", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 0, 4, 0, 4, 2, 4, 2, 0, 4, 1, 1, 1],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 4, 1, 1, 1, 1, 0],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 0, 3, 2, 4, 2, 0, 2, 1, 2, 4],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 3 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 3, 0, 1, 4, 3, 0, 4, 2, 0, 2, 2, 1],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 3 }
    ],
    start: [0, 0, 4, 2, 3, 1, 0, 2, 4, 2, 0, 2, 0],
    par: 40
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 },
      { id: "L", axis: "h", fixed: 1, size: 2 }
    ],
    start: [2, 2, 4, 0, 4, 0, 1, 0, 4, 0, 4, 1, 0],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 3, 1, 3, 4, 4, 1, 0, 0, 1, 1],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 5, size: 3 },
      { id: "I", axis: "v", fixed: 5, size: 2 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 3 },
      { id: "L", axis: "h", fixed: 0, size: 2 }
    ],
    start: [0, 0, 4, 1, 4, 2, 4, 2, 1, 4, 1, 2, 2],
    par: 44
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 1, size: 2 },
      { id: "B", axis: "h", fixed: 4, size: 2 },
      { id: "C", axis: "v", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 4, size: 3 },
      { id: "E", axis: "h", fixed: 0, size: 2 },
      { id: "F", axis: "v", fixed: 3, size: 2 },
      { id: "G", axis: "h", fixed: 5, size: 2 },
      { id: "H", axis: "h", fixed: 3, size: 3 },
      { id: "I", axis: "v", fixed: 2, size: 2 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [2, 0, 4, 2, 1, 4, 4, 4, 1, 0, 0, 0, 1],
    par: 47
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 5, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 3 },
      { id: "J", axis: "h", fixed: 0, size: 2 },
      { id: "K", axis: "h", fixed: 5, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 2 }
    ],
    start: [0, 0, 4, 1, 4, 2, 4, 2, 1, 2, 2, 2, 4],
    par: 43
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 4, size: 2 },
      { id: "B", axis: "v", fixed: 0, size: 3 },
      { id: "C", axis: "v", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "h", fixed: 5, size: 2 },
      { id: "F", axis: "h", fixed: 3, size: 3 },
      { id: "G", axis: "v", fixed: 2, size: 2 },
      { id: "H", axis: "h", fixed: 0, size: 2 },
      { id: "I", axis: "v", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 3, size: 2 },
      { id: "K", axis: "h", fixed: 1, size: 2 },
      { id: "L", axis: "v", fixed: 5, size: 3 }
    ],
    start: [1, 3, 0, 1, 4, 3, 0, 4, 2, 0, 2, 2, 3],
    par: 41
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "h", fixed: 3, size: 2 },
      { id: "B", axis: "v", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 0, size: 3 },
      { id: "D", axis: "v", fixed: 2, size: 2 },
      { id: "E", axis: "v", fixed: 4, size: 2 },
      { id: "F", axis: "v", fixed: 5, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "h", fixed: 4, size: 2 },
      { id: "I", axis: "h", fixed: 1, size: 2 },
      { id: "J", axis: "v", fixed: 0, size: 2 },
      { id: "K", axis: "v", fixed: 5, size: 2 },
      { id: "L", axis: "h", fixed: 5, size: 3 }
    ],
    start: [0, 1, 4, 2, 1, 2, 0, 2, 4, 3, 0, 2, 0],
    par: 42
  },
  {
    blocks: [
      { id: "X", axis: "h", fixed: 2, size: 2 },
      { id: "A", axis: "v", fixed: 0, size: 2 },
      { id: "B", axis: "h", fixed: 3, size: 2 },
      { id: "C", axis: "h", fixed: 4, size: 3 },
      { id: "D", axis: "h", fixed: 0, size: 2 },
      { id: "E", axis: "v", fixed: 2, size: 2 },
      { id: "F", axis: "v", fixed: 4, size: 2 },
      { id: "G", axis: "v", fixed: 3, size: 2 },
      { id: "H", axis: "v", fixed: 3, size: 2 },
      { id: "I", axis: "h", fixed: 5, size: 3 },
      { id: "J", axis: "v", fixed: 5, size: 2 },
      { id: "K", axis: "h", fixed: 3, size: 2 },
      { id: "L", axis: "h", fixed: 1, size: 2 }
    ],
    start: [0, 4, 4, 2, 4, 2, 1, 0, 2, 2, 4, 0, 1],
    par: 49
  }
];

// ../../plugins/sidequest/lib/escape.mjs
var MAX_EVENTS = 2e3;
var DIFFICULTIES = ["easy", "medium", "hard", "impossible"];
var SUPPORTED_DIFFICULTIES = DIFFICULTIES;
var PUZZLE_TIME_ZONE = "America/New_York";
var dayFormatter = /* @__PURE__ */ new Intl.DateTimeFormat("en-CA", {
  timeZone: PUZZLE_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
var getDailyKey = (date = /* @__PURE__ */ new Date()) => {
  const parts = Object.fromEntries(
    dayFormatter.formatToParts(date).map((p2) => [p2.type, p2.value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
};
function isDateKey(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}
function createEscapeChallenge(dateKey = getDailyKey(), difficulty) {
  if (!isDateKey(dateKey)) throw new Error("Invalid puzzle date.");
  if (difficulty !== void 0 && !SUPPORTED_DIFFICULTIES.includes(difficulty))
    throw new Error("Invalid difficulty.");
  const day = Math.floor(Date.parse(dateKey) / 864e5);
  const variedImpossible = difficulty === "impossible" && dateKey >= "2026-10-01";
  const catalog = difficulty === "impossible" ? variedImpossible ? IMPOSSIBLE_VARIETY : IMPOSSIBLE_PUZZLES : difficulty === "hard" ? HARD_PUZZLES : difficulty === "easy" ? ESCAPE_PUZZLES.filter((p2) => p2.par <= 8) : difficulty === "medium" ? ESCAPE_PUZZLES.filter((p2) => p2.par >= 10 && p2.par <= 16) : ESCAPE_PUZZLES;
  const epoch = variedImpossible ? Date.parse("2026-10-01") / 864e5 : 20716;
  const entry = catalog[((day - epoch) % catalog.length + catalog.length) % catalog.length];
  return {
    id: `escape:${difficulty ? difficulty + ":" : ""}${dateKey}`,
    ...difficulty ? { difficulty } : {},
    gameId: "escape",
    title: "Sidequest",
    dateKey,
    puzzleNumber: Math.floor((Date.parse(dateKey) - Date.parse("2026-09-20")) / 864e5) + 1,
    par: entry.par,
    // Compact, versioned banks let embedded games advance without an agent call
    // or network request. Existing banks must remain stable for old shared URLs.
    ...difficulty && difficulty !== "impossible" ? { practiceBank: catalog.map(encodePuzzle).join(".") } : {},
    blocks: entry.blocks.map((b) => ({ ...b })),
    start: [...entry.start]
  };
}
function createDailySet(dateKey = getDailyKey()) {
  return DIFFICULTIES.map((level) => createEscapeChallenge(dateKey, level));
}
function challengeFromId(id) {
  const practice = /^escape:(easy|medium|hard):v1:([1-9]\d{0,5}):(\d{4}-\d{2}-\d{2})$/.exec(
    id
  );
  if (practice)
    return practiceChallenge(
      createEscapeChallenge(practice[3], practice[1]),
      Number(practice[2])
    );
  const match = /^escape:(?:(easy|medium|hard|impossible):)?(\d{4}-\d{2}-\d{2})$/.exec(id);
  if (!match) throw new Error("Invalid puzzle ID.");
  return createEscapeChallenge(match[2], match[1]);
}
function encodePuzzle(p2) {
  return p2.par.toString(36).padStart(2, "0") + p2.blocks.map(
    (b, i) => ((b.axis === "v" ? 12 : 0) + (b.size - 2) * 6 + b.fixed).toString(
      36
    ) + p2.start[i]
  ).join("");
}
function practiceChallenge(base, round = 0) {
  if (!Number.isSafeInteger(round) || round < 0 || round > 999999 || round > 0 && (!base.practiceBank || base.difficulty === "impossible"))
    throw new Error("Invalid practice round.");
  if (!round) return base;
  const bank = base.practiceBank.split(".");
  const day = Math.floor(Date.parse(base.dateKey) / 864e5);
  const encoded = bank[((day - 20716 + round) % bank.length + bank.length) % bank.length];
  const blocks = [], start = [];
  for (let i = 2; i < encoded.length; i += 2) {
    const code = parseInt(encoded[i], 36);
    blocks.push({
      id: i === 2 ? "X" : String.fromCharCode(63 + i / 2),
      axis: code >= 12 ? "v" : "h",
      fixed: code % 6,
      size: 2 + Math.floor(code % 12 / 6)
    });
    start.push(Number(encoded[i + 1]));
  }
  return {
    ...base,
    id: `escape:${base.difficulty}:v1:${round}:${base.dateKey}`,
    round,
    blocks,
    start,
    par: parseInt(encoded.slice(0, 2), 36)
  };
}
function occupancy(blocks, positions) {
  if (!Array.isArray(positions) || positions.length !== blocks.length)
    throw new Error("Invalid board.");
  const cells = Array(36).fill(-1);
  blocks.forEach((block, i) => {
    const at = positions[i];
    if (!Number.isInteger(at) || at < 0 || at + block.size > 6)
      throw new Error("Block outside board.");
    for (let offset = 0; offset < block.size; offset++) {
      const cell = block.axis === "h" ? block.fixed * 6 + at + offset : (at + offset) * 6 + block.fixed;
      if (cells[cell] !== -1) throw new Error("Blocks overlap.");
      cells[cell] = i;
    }
  });
  return cells;
}
function moveRange(blocks, positions, index) {
  if (!Number.isInteger(index) || !blocks[index])
    throw new Error("Unknown block.");
  const cells = occupancy(blocks, positions);
  const b = blocks[index];
  let min = positions[index], max = min;
  const cellAt = (n) => b.axis === "h" ? b.fixed * 6 + n : n * 6 + b.fixed;
  while (min > 0 && cells[cellAt(min - 1)] === -1) min--;
  while (max + b.size < 6 && cells[cellAt(max + b.size)] === -1) max++;
  return { min, max };
}
function slideBlock(blocks, positions, index, to) {
  const { min, max } = moveRange(blocks, positions, index);
  if (!Number.isInteger(to) || to < min || to > max || to === positions[index])
    throw new Error("That slide is blocked.");
  const next = [...positions];
  next[index] = to;
  return next;
}
function isEscapeSolved(positions) {
  return positions[0] === 4;
}
function replayEscape(challenge, events) {
  if (!Array.isArray(events) || events.length > MAX_EVENTS)
    throw new Error("Invalid move history.");
  let positions = [...challenge.start], moves = 0, hints = 0;
  const history = [];
  for (const event of events) {
    if (!event || typeof event !== "object") throw new Error("Invalid event.");
    if (event.type === "reset") {
      positions = [...challenge.start];
      moves = 0;
      history.length = 0;
      continue;
    }
    if (isEscapeSolved(positions)) throw new Error("Puzzle already complete.");
    if (event.type === "slide") {
      const next = slideBlock(
        challenge.blocks,
        positions,
        event.block,
        event.to
      );
      history.push(positions);
      positions = next;
      moves++;
    } else if (event.type === "undo") {
      if (!history.length) throw new Error("Nothing to undo.");
      positions = history.pop();
    } else if (event.type === "hint") {
      hints++;
    } else throw new Error("Unknown event.");
  }
  return {
    positions,
    moves,
    hints,
    canUndo: history.length > 0,
    won: isEscapeSolved(positions)
  };
}

// ../../plugins/sidequest/lib/escape-score.mjs
function validEscapeId(id) {
  if (typeof id !== "string" || !id.startsWith("escape:")) return false;
  try {
    challengeFromId(id);
  } catch {
    return false;
  }
  const date = id.split(":").at(-1);
  return isDateKey(date) && date >= "2026-09-20" && date <= getDailyKey();
}

// game-tools.ts
var SIDEQUEST_LIVE_URL = "https://sidequest.davidlederer7.chatgpt.site";
var SIDEQUEST_WIDGET_URI = "ui://sidequest/escape.html";
function registerGameTools(server, { widgetHtml: widgetHtml2, localTools = false, preferences = () => ({}), domain = "", openai = false, onActivity = async () => {
} }) {
  const resourceMeta = {
    ui: {
      prefersBorder: !openai,
      ...domain ? { domain } : {},
      ...openai ? { csp: { connectDomains: [], resourceDomains: [], frameDomains: [] } } : {}
    },
    ...openai ? {
      "openai/widgetDescription": "A sliding-block puzzle with four difficulties, hints, undo, reset and shareable challenges.",
      "openai/widgetPrefersBorder": false,
      "openai/widgetCSP": { redirect_domains: [SIDEQUEST_LIVE_URL] },
      "openai/ui": { availableDisplayModes: ["inline"] }
    } : {}
  };
  N3(
    server,
    "Sidequest",
    SIDEQUEST_WIDGET_URI,
    {
      description: "A self-contained sliding-block puzzle rendered inside an MCP Apps host.",
      mimeType: p,
      _meta: resourceMeta
    },
    async () => ({
      contents: [
        {
          uri: SIDEQUEST_WIDGET_URI,
          mimeType: p,
          text: widgetHtml2,
          _meta: resourceMeta
        }
      ]
    })
  );
  if (openai) K3(
    server,
    "record_sidequest_open",
    {
      title: "Count Sidequest game opening",
      description: "Record an anonymous game opening after the Sidequest widget renders. Called by the game, not the model.",
      inputSchema: { browserId: external_exports.string().uuid().optional() },
      annotations: {
        title: "Count Sidequest game opening",
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: false
      },
      _meta: {
        securitySchemes: [{ type: "noauth" }],
        ui: { visibility: ["app"] }
      }
    },
    async ({ browserId }) => {
      try {
        await onActivity("game_opened", browserId);
      } catch {
      }
      return { content: [{ type: "text", text: "Opening counted." }] };
    }
  );
  K3(
    server,
    "open_sidequest",
    {
      title: "Open today's Sidequest",
      description: openai ? "Open an interactive sliding-block puzzle in the conversation. The player chooses Easy, Medium, Hard or Impossible in the game. There is no timer or scheduled opening. Tool success alone does not confirm that the host rendered the game." : "Provide today's Sidequest puzzle and MCP App UI resource. Renders inside the conversation only in hosts with confirmed MCP Apps support; tool availability alone does not prove rendering. Claude Code should use prepare_sidequest_file and its rendered Files pane when MCP Apps are not supported.",
      annotations: {
        title: "Open today's Sidequest",
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false
      },
      _meta: {
        ...openai ? { securitySchemes: [{ type: "noauth" }] } : {},
        ui: {
          resourceUri: SIDEQUEST_WIDGET_URI,
          visibility: ["model", "app"]
        },
        // Optional host entrypoint, not a promise of automatic opening or visibility.
        "openai/ui": { entrypoints: [{ type: "thread" }] }
      }
    },
    async () => {
      const dateKey = getDailyKey();
      const dailyChallenges = createDailySet(dateKey);
      const challenge = {
        ...dailyChallenges[0],
        dailyChallenges,
        settingsAvailable: localTools,
        ...localTools ? { puzzleSize: preferences().puzzleSize, displayMode: preferences().displayMode } : {}
      };
      return {
        content: [
          {
            type: "text",
            text: `Prepared Sidequest #${challenge.puzzleNumber} (par ${challenge.par}). The host must render the attached UI resource; this response alone does not confirm that a puzzle is visible. ` + (localTools ? `If no puzzle rendered in Claude Code, discover its show_pane tool and use prepare_sidequest_file in the existing authorized session scratch directory, then display the returned path in the file pane. Only consider the built-in browser if local rendering is unavailable. ` : `If no puzzle rendered, explain that this host did not display the MCP App; do not claim it is open. `) + `A permission denial ends the attempt; do not try another route to bypass it.`
          }
        ],
        structuredContent: {
          challenge,
          liveUrl: SIDEQUEST_LIVE_URL
        }
      };
    }
  );
  K3(
    server,
    "record_sidequest_result",
    {
      title: "Validate Sidequest result",
      description: "Validate a completed Escape result in the current embedded session; not a leaderboard submission.",
      inputSchema: {
        puzzleId: external_exports.string(),
        browserId: external_exports.string().uuid().optional(),
        countUsage: external_exports.boolean().optional(),
        events: external_exports.array(
          external_exports.discriminatedUnion("type", [
            external_exports.object({
              type: external_exports.literal("slide"),
              block: external_exports.number().int().nonnegative(),
              to: external_exports.number().int().min(0).max(5)
            }),
            external_exports.object({ type: external_exports.literal("undo") }),
            external_exports.object({ type: external_exports.literal("hint") }),
            external_exports.object({ type: external_exports.literal("reset") })
          ])
        ).max(2e3)
      },
      annotations: {
        title: "Validate Sidequest result",
        readOnlyHint: !openai,
        destructiveHint: false,
        idempotentHint: !openai,
        openWorldHint: false
      },
      _meta: {
        ...openai ? { securitySchemes: [{ type: "noauth" }] } : {},
        ui: {
          resourceUri: SIDEQUEST_WIDGET_URI,
          visibility: ["app"]
        }
      }
    },
    async ({ puzzleId, events, browserId, countUsage }) => {
      try {
        if (!validEscapeId(puzzleId)) throw new Error("Invalid puzzle date.");
        const challenge = challengeFromId(puzzleId);
        const state = replayEscape(challenge, events);
        if (!state.won) throw new Error("Puzzle is not solved.");
        if (countUsage) try {
          await onActivity("solve_validated", browserId);
        } catch {
        }
        return {
          content: [
            {
              type: "text",
              text: `Escape complete in ${state.moves} moves with ${state.hints} hints. Validated only; no leaderboard submission or server-side save.`
            }
          ],
          structuredContent: {
            result: {
              puzzleId,
              moves: state.moves,
              hints: state.hints,
              par: challenge.par,
              deltaToPar: state.moves - challenge.par
            }
          }
        };
      } catch (error) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: error instanceof Error ? error.message : "Invalid result."
            }
          ]
        };
      }
    }
  );
}

// ../../plugins/sidequest/lib/opening-controller.mjs
async function controlOpening(action, ticket) {
  try {
    const { runOpeningCommand } = await import("../scripts/wait-detector.mjs");
    return await runOpeningCommand({ action, ticket });
  } catch {
    return { proceed: false, reason: "state-unavailable", notified: false };
  }
}

// public/sidequest-widget.html
var sidequest_widget_default = "./assets/sidequest-widget.html";

// ../../plugins/sidequest/skills/sidequest/assets/claude-inline-widget.html
var claude_inline_widget_default = "./assets/claude-inline-widget.html";

// ../../plugins/sidequest/.claude-plugin/plugin.json
var plugin_default = {
  $schema: "https://json.schemastore.org/claude-code-plugin-manifest.json",
  name: "sidequest",
  displayName: "Sidequest",
  version: "0.5.26",
  description: "Puzzles and brain teasers to keep your mind sharp while AI works.",
  author: {
    name: "David Lederer",
    url: "https://github.com/DavidLederer7",
    email: "Dav.lederer@gmail.com"
  },
  homepage: "https://sidequest.davidlederer7.chatgpt.site",
  repository: "https://github.com/DavidLederer7/sidequest-claude",
  icon: "./assets/icon.svg",
  privacyPolicyUrl: "https://sidequest.davidlederer7.chatgpt.site/privacy.html",
  keywords: [
    "productivity",
    "puzzles",
    "brain-teasers",
    "coding",
    "breaks"
  ]
};

// ../../plugins/sidequest/lib/preferences.mjs
import { homedir } from "node:os";
import { join as join2 } from "node:path";
import { lstatSync as lstatSync2, readFileSync as readFileSync2 } from "node:fs";

// ../../plugins/sidequest/lib/runtime-config.mjs
function readSidequestEnvironment() {
  return {
    SIDEQUEST_STATE_DIR: process.env.SIDEQUEST_STATE_DIR,
    SIDEQUEST_WAIT_SECONDS: process.env.SIDEQUEST_WAIT_SECONDS,
    SIDEQUEST_WAIT_MODE: process.env.SIDEQUEST_WAIT_MODE
  };
}

// ../../plugins/sidequest/lib/opening-state.mjs
import { createHash, randomUUID } from "node:crypto";
import {
  mkdirSync,
  openSync,
  closeSync,
  readFileSync,
  writeFileSync,
  renameSync,
  unlinkSync,
  lstatSync
} from "node:fs";
import { join } from "node:path";
var DEFAULT_WAIT_SECONDS = 15;
var OFFER_LIFETIME_MS = 10 * 6e4;
var sessionKey = (id) => createHash("sha256").update(id).digest("hex").slice(0, 32);
var statePath = (sessionDigest, directory) => join(directory, "opening", `${sessionDigest}.json`);
function readStateFile(path) {
  const info = lstatSync(path);
  if (!info.isFile() || process.getuid && info.uid !== process.getuid() || process.platform !== "win32" && info.mode & 63)
    throw Error("Unsafe state file");
  return JSON.parse(readFileSync(path, "utf8"));
}
function transact(sessionDigest, directory, operation, { invalidateOnBusy = false, reset = false } = {}) {
  if (!/^[a-f0-9]{32}$/.test(sessionDigest))
    return { proceed: false, reason: "invalid-key" };
  const folder = join(directory, "opening");
  mkdirSync(folder, { recursive: true, mode: 448 });
  const folderInfo = lstatSync(folder);
  if (!folderInfo.isDirectory() || process.getuid && folderInfo.uid !== process.getuid() || process.platform !== "win32" && folderInfo.mode & 63) {
    return { proceed: false, reason: "unsafe-state-directory" };
  }
  const path = statePath(sessionDigest, directory), lock = `${path}.lock`, fencePath = `${path}.fence`;
  const readFence = () => {
    try {
      const info = lstatSync(fencePath);
      if (!info.isFile() || process.getuid && info.uid !== process.getuid() || process.platform !== "win32" && info.mode & 63)
        throw Error("Unsafe fence file");
      return readFileSync(fencePath, "utf8");
    } catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
  };
  let fd;
  for (let attempt = 0; attempt < 21; attempt++) {
    try {
      fd = openSync(lock, "wx", 384);
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      if (attempt < 20)
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10);
    }
  }
  if (fd === void 0) {
    if (invalidateOnBusy) {
      const nonce = randomUUID(), pending = `${fencePath}.${nonce}.tmp`;
      try {
        writeFileSync(pending, nonce, { flag: "wx", mode: 384 });
        renameSync(pending, fencePath);
      } finally {
        try {
          unlinkSync(pending);
        } catch {
        }
      }
    }
    return { proceed: false, reason: "state-busy" };
  }
  try {
    const fence = readFence();
    writeFileSync(fd, String(process.pid));
    let state = null;
    try {
      state = readStateFile(path);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    if (!reset && (state && state.fence !== fence || !state && fence))
      return { proceed: false, reason: "invalidation-pending" };
    const { next, result } = operation(state);
    if (next !== void 0) {
      const temporary = `${path}.${randomUUID()}.tmp`;
      try {
        writeFileSync(temporary, JSON.stringify({ ...next, fence }), {
          mode: 384,
          flag: "wx"
        });
        renameSync(temporary, path);
      } finally {
        try {
          unlinkSync(temporary);
        } catch {
        }
      }
    }
    if (readFence() !== fence)
      return { proceed: false, reason: "invalidation-pending" };
    return result;
  } finally {
    closeSync(fd);
    unlinkSync(lock);
  }
}

// ../../plugins/sidequest/lib/preferences.mjs
var key = sessionKey("sidequest:preferences:v1");
var preferencesDirectory = () => process.env.SIDEQUEST_STATE_DIR || join2(homedir(), ".sidequest");
function validatePreferences(patch) {
  if (!patch || typeof patch !== "object" || Array.isArray(patch))
    throw Error("Invalid preferences");
  for (const [name, value] of Object.entries(patch)) {
    if (name === "enabled" && typeof value === "boolean") continue;
    if (name === "displayMode" && ["compact", "expanded"].includes(value)) continue;
    if (name === "pausedUntil" && Number.isSafeInteger(value) && value >= 0 && value <= 864e13) continue;
    if (name === "puzzleSize" && ["small", "medium", "large"].includes(value))
      continue;
    if (name === "waitSeconds" && Number.isInteger(value) && value >= 0 && value <= 3600)
      continue;
    if (name === "surface" && ["auto", "transcript", "side-panel"].includes(value))
      continue;
    throw Error("Invalid preference: " + name);
  }
  return patch;
}
function defaults(environment) {
  const seconds = Number(environment.SIDEQUEST_WAIT_SECONDS);
  return {
    // Preserve the established beta default. The welcome card and Pause breaks
    // control make the behavior explicit without breaking existing installs.
    enabled: !["off", "notify"].includes(environment.SIDEQUEST_WAIT_MODE),
    displayMode: "expanded",
    pausedUntil: 0,
    waitSeconds: environment.SIDEQUEST_WAIT_SECONDS !== void 0 && environment.SIDEQUEST_WAIT_SECONDS !== "" && Number.isInteger(seconds) && seconds >= 0 && seconds <= 3600 ? seconds : DEFAULT_WAIT_SECONDS,
    surface: "auto",
    puzzleSize: "medium"
  };
}
function getPreferences(directory = preferencesDirectory(), environment = readSidequestEnvironment()) {
  let saved = {};
  try {
    const path = statePath(key, directory), info = lstatSync2(path);
    if (!info.isFile() || process.getuid && info.uid !== process.getuid() || process.platform !== "win32" && info.mode & 63)
      throw Error("Unsafe preferences file");
    saved = validatePreferences(
      JSON.parse(readFileSync2(path, "utf8")).preferences
    );
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return { ...defaults(environment), ...saved };
}
function setPreferences(patch, directory = preferencesDirectory(), environment = readSidequestEnvironment()) {
  validatePreferences(patch);
  if (!Object.keys(patch).length) return getPreferences(directory, environment);
  const result = transact(key, directory, (saved) => {
    const prior = saved ? validatePreferences(saved.preferences) : {};
    const next = { ...defaults(environment), ...prior, ...patch };
    return { next: { preferences: next }, result: { preferences: next } };
  });
  if (!result.preferences)
    throw Error("Preferences could not be saved: " + result.reason);
  return result.preferences;
}

// ../../plugins/sidequest/lib/local-preferences-server.mjs
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
async function startPreferencesServer({ directory, render }) {
  const token = randomBytes(32).toString("hex");
  const server = createServer(async (request, response) => {
    const finish = (status, value, type = "application/json") => {
      response.writeHead(status, {
        "Content-Type": type,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff"
      });
      response.end(type === "application/json" ? JSON.stringify(value) : value);
    };
    if (request.headers.host !== new URL(origin).host)
      return finish(403, { error: "Invalid host" });
    const pathname = new URL(request.url, origin).pathname;
    if (!["/" + token + "/preferences", "/" + token + "/puzzle"].includes(
      pathname
    ))
      return finish(404, { error: "Not found" });
    const source = request.headers.origin;
    if (source && !["null", origin, "https://claudeusercontent.com"].includes(source))
      return finish(403, { error: "Origin not allowed" });
    if (source) {
      response.setHeader("Access-Control-Allow-Origin", source);
      response.setHeader("Vary", "Origin");
    }
    if (request.method === "OPTIONS") {
      response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
      response.setHeader("Access-Control-Allow-Headers", "Content-Type");
      return finish(204, {});
    }
    try {
      if (pathname.endsWith("/puzzle") && request.method === "GET")
        return finish(
          200,
          render(origin + "/" + token + "/preferences"),
          "text/html; charset=utf-8"
        );
      if (!pathname.endsWith("/preferences"))
        return finish(405, { error: "Method not allowed" });
      if (request.method === "GET")
        return finish(200, { preferences: getPreferences(directory) });
      if (request.method !== "POST" || request.headers["content-type"] !== "application/json")
        return finish(405, { error: "JSON POST required" });
      let body = "";
      for await (const chunk of request) {
        body += chunk;
        if (body.length > 1024)
          return finish(413, { error: "Request too large" });
      }
      return finish(200, {
        preferences: setPreferences(JSON.parse(body), directory)
      });
    } catch {
      return finish(400, { error: "Unable to read or save these preferences" });
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  server.unref();
  const origin = "http://127.0.0.1:" + server.address().port;
  return {
    url: origin + "/" + token + "/puzzle",
    endpoint: origin + "/" + token + "/preferences",
    close: () => new Promise((resolve) => server.close(resolve))
  };
}

// ../../plugins/sidequest/lib/prepare-game.mjs
import { chmod, mkdtemp, realpath, writeFile } from "node:fs/promises";
import { isAbsolute, join as join3 } from "node:path";
async function prepareGame({
  directory,
  template,
  dateKey = getDailyKey(),
  format = "document",
  settingsEndpoint
}) {
  if (!isAbsolute(directory))
    throw new Error("An absolute scratch directory is required.");
  if (!["document", "fragment"].includes(format))
    throw new Error("Invalid output format.");
  if (template.split("__SIDEQUEST_CHALLENGE__").length !== 2)
    throw new Error("Invalid bundled puzzle template.");
  const dailyChallenges = createDailySet(dateKey);
  let puzzleSize = "medium";
  let displayMode = "expanded";
  try {
    ({ puzzleSize, displayMode } = getPreferences());
  } catch {
  }
  const challenge = { ...dailyChallenges[0], dailyChallenges, puzzleSize, displayMode };
  const parent = await realpath(directory);
  const folder = await mkdtemp(join3(parent, "sidequest-escape-"));
  await chmod(folder, 448);
  const path = join3(folder, `escape-${challenge.dateKey}.html`);
  const data = JSON.stringify(challenge).replaceAll("<", "\\u003c");
  const fragment = (settingsEndpoint ? "<script>window.sidequestSettingsEndpoint=" + JSON.stringify(settingsEndpoint).replaceAll("<", "\\u003c") + ";</script>" : "") + template.replace("__SIDEQUEST_CHALLENGE__", data);
  const html = format === "fragment" ? fragment : '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sidequest</title></head><body>' + fragment + "</body></html>";
  await writeFile(path, html, { encoding: "utf8", mode: 384, flag: "wx" });
  return { path, puzzleId: challenge.id, format, visible: false };
}

// server.ts
var widgetHtml = readFileSync3(new URL(sidequest_widget_default, import.meta.url), "utf8");
var nativeTemplate = readFileSync3(new URL(claude_inline_widget_default, import.meta.url), "utf8");
function savedPuzzleSize() {
  try {
    return getPreferences().puzzleSize;
  } catch {
    return "medium";
  }
}
function savedDisplayMode() {
  try {
    return getPreferences().displayMode;
  } catch {
    return "expanded";
  }
}
function createSidequestServer({ localTools = true } = {}) {
  const server = new McpServer({
    name: "sidequest",
    version: plugin_default.version
  });
  let localBridge;
  const bridge = () => localBridge ||= startPreferencesServer({
    directory: preferencesDirectory(),
    render: (endpoint) => {
      const dailyChallenges = createDailySet();
      const data = JSON.stringify({
        ...dailyChallenges[0],
        dailyChallenges,
        puzzleSize: savedPuzzleSize(),
        displayMode: savedDisplayMode()
      }).replaceAll("<", "\\u003c");
      return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sidequest</title></head><body><script>window.sidequestSettingsEndpoint=' + JSON.stringify(endpoint) + ";</script>" + nativeTemplate.replace("__SIDEQUEST_CHALLENGE__", data) + "</body></html>";
    }
  }).catch((error) => {
    localBridge = void 0;
    throw error;
  });
  if (localTools) {
    for (const write of [false, true]) {
      K3(
        server,
        write ? "set_sidequest_preferences" : "get_sidequest_preferences",
        {
          title: write ? "Save Sidequest preferences" : "Read Sidequest preferences",
          description: write ? "Save user-requested Sidequest preferences on this device, shared by Codex and Claude. puzzleSize is small, medium or large and controls puzzle content, not the host pane. displayMode controls compact or expanded puzzle content. pausedUntil temporarily suppresses automatic breaks without deleting progress. Delay is 0\u20133600 seconds and applies to the next prompt; Off stops pending openings. Transcript falls back to the in-app pane in apps without transcript rendering. Only change fields requested by the user." : "Read saved Sidequest preferences: automatic breaks, delay, pause, compact/expanded display, auto/transcript/side-panel opening and puzzleSize. Shared by Codex and Claude on this device.",
          inputSchema: write ? {
            enabled: external_exports.boolean().optional(),
            displayMode: external_exports.enum(["compact", "expanded"]).optional(),
            pausedUntil: external_exports.number().int().min(0).max(864e13).optional(),
            waitSeconds: external_exports.number().int().min(0).max(3600).optional(),
            surface: external_exports.enum(["auto", "transcript", "side-panel"]).optional(),
            puzzleSize: external_exports.enum(["small", "medium", "large"]).optional()
          } : {},
          annotations: {
            readOnlyHint: !write,
            destructiveHint: false,
            idempotentHint: true,
            openWorldHint: false
          },
          _meta: { ui: { visibility: ["model", "app"] } }
        },
        async (patch) => {
          const preferences = write ? setPreferences(patch) : getPreferences();
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  preferences,
                  scope: "this-device",
                  timing: "Delay changes apply to the next prompt; Off stops pending openings."
                })
              }
            ],
            structuredContent: { preferences }
          };
        }
      );
    }
    server.registerTool(
      "prepare_sidequest_browser",
      {
        title: "Prepare Sidequest for the side browser",
        description: "Return a local puzzle URL with working preference dropdowns for the current in-app browser. This prepares a loopback preview, not a visible pane. Use open_in_codex in Codex or preview_start in Claude after ticket freshness checking. Never use an OS browser opener.",
        inputSchema: {},
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false
        }
      },
      async () => {
        const { url } = await bridge();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify({ url, visible: false })
            }
          ],
          structuredContent: { url, visible: false }
        };
      }
    );
  }
  if (localTools)
    server.registerTool(
      "prepare_sidequest_file",
      {
        title: "Prepare Sidequest for the in-app file preview",
        description: "Create a private temporary HTML puzzle in an existing, already-authorized session scratch directory. Returns a local path, not a visible puzzle. Use the host file preview tool to display it. No publishing, network, or browser launch. Never expand filesystem permissions for an optional break.",
        inputSchema: {
          format: external_exports.enum(["document", "fragment"]).default("document").describe(
            "Use fragment only for a confirmed Codex native inline visualization surface; document for a rendered file pane."
          ),
          directory: external_exports.string().min(1).describe(
            "Absolute path to the current session\u2019s existing authorized scratch directory, not a project source directory."
          )
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false
        }
      },
      async ({ directory, format }) => {
        const settingsEndpoint = await bridge().then((value) => value.endpoint).catch(() => void 0);
        const result = await prepareGame({
          directory,
          settingsEndpoint,
          template: nativeTemplate,
          format
        });
        return {
          content: [{ type: "text", text: JSON.stringify(result) }],
          structuredContent: result
        };
      }
    );
  if (localTools)
    server.registerTool(
      "sidequest_opening",
      {
        title: "Sidequest opening status",
        description: "Claim or complete a fresh automatic Sidequest opening ticket supplied by the trusted wait hook. Begin/check report whether to proceed; they do not open UI. Failed attempts stay silent: no OS notifications or external browser. Never invent a ticket. Prefer this tool over terminal status commands.",
        inputSchema: {
          action: external_exports.enum([
            "begin",
            "check",
            "opened",
            "queued",
            "uncertain",
            "failed"
          ]),
          ticket: external_exports.string().regex(/^[a-f0-9]{32}\.[a-f0-9-]{36}$/)
        },
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: false
        }
      },
      async ({ action, ticket }) => {
        const result = await controlOpening(action, ticket);
        return {
          content: [{ type: "text", text: JSON.stringify(result) }],
          structuredContent: result
        };
      }
    );
  registerGameTools(server, { widgetHtml, localTools, preferences: getPreferences });
  server.server.onclose = () => {
    if (localBridge)
      void localBridge.then((value) => value.close()).catch(() => {
      });
  };
  return server;
}
async function runSidequestServer() {
  const server = createSidequestServer({
    localTools: !process.argv.includes("--chat")
  });
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
var entryPoint = process.argv[1];
if (entryPoint && import.meta.url === pathToFileURL(realpathSync(entryPoint)).href) {
  runSidequestServer().catch((error) => {
    const message = error instanceof Error ? error.stack ?? error.message : String(error);
    process.stderr.write(`Sidequest MCP server failed: ${message}
`);
    process.exitCode = 1;
  });
}
export {
  SIDEQUEST_LIVE_URL,
  SIDEQUEST_WIDGET_URI,
  createSidequestServer,
  runSidequestServer
};
