// 生成 2020-2040 农历/干支/节气/节日紧凑查表，并注入 Kindle 看板模板
const fs = require("fs");
const { Solar } = require("lunar-javascript");

const out = {};
for (let y = 2020; y <= 2040; y++) {
  const start = new Date(y, 0, 1);
  const end = new Date(y, 11, 31);
  const days = [], months = {}, jieqi = {}, festivals = {};
  let cur = new Date(start);
  while (cur <= end) {
    const key = String(cur.getMonth() + 1).padStart(2, "0") + "-" + String(cur.getDate()).padStart(2, "0");
    const idx = Math.round((cur - start) / 86400000);
    const l = Solar.fromYmd(y, cur.getMonth() + 1, cur.getDate()).getLunar();
    days[idx] = l.getDay();
    const jq = l.getJieQi();
    if (jq) jieqi[key] = jq;
    if (l.getDayInChinese() === "初一") months[key] = l.getMonthInChinese();
    const fsList = l.getFestivals();
    if (fsList && fsList.length) festivals[key] = fsList[0];
    const ofsList = l.getOtherFestivals();
    if (ofsList && ofsList.length && !festivals[key]) festivals[key] = ofsList[0];
    cur.setDate(cur.getDate() + 1);
  }
  const sample = Solar.fromYmd(y, 6, 1).getLunar();
  out[y] = { gz: sample.getYearInGanZhi(), sx: sample.getYearShengXiao(), d: days, m: months, q: jieqi, f: festivals };
}

const json = JSON.stringify(out);
const tplPath = process.argv[2] || "kindle-dashboard.template.html";
const outPath = process.argv[3] || "kindle-dashboard.html";
const tpl = fs.readFileSync(tplPath, "utf8");
if (tpl.indexOf("/*__LUNAR_JSON__*/") < 0) throw new Error("placeholder not found");
fs.writeFileSync(outPath, tpl.replace("/*__LUNAR_JSON__*/", json));
console.log("generated", outPath, fs.statSync(outPath).size, "bytes");
