import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "身份证换证";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "id_renew",
    description: "身份证换证：返回办理流程与要点。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  return { output: { steps: ["期满前3个月可换", "材料：旧证+户口本（部分地）", "就近派出所/行政中心（全国通办）", "办理周期15个工作日（加急7天）", "换证工本费20元"], note: "身份证换证：16-25岁换10年期、26-45岁换20年期。异地可办（无需回户籍地）。" } };
})(args),
  }));
}

export { apply, inject, name };
