import { installPluginSchema, folderPluginInfoSchema } from "./typing";
import plugin from "../plugin.json" assert { type: "json" };
import pluginConfig from "../pluginConfig.json" assert { type: "json" };

try {
  const result = installPluginSchema.safeParse(plugin);

  if (!result.success) {
    console.error("❌ plugin.json validation failed:");
    console.error(result.error.format());
    process.exit(1);
  }
  const configResult = folderPluginInfoSchema.safeParse(pluginConfig);

  if (!configResult.success) {
    console.error("❌ pluginConfig.json validation failed:");
    console.error(configResult.error.format());
    process.exit(1);
  }

  console.log("✅ plugin.json validation passed");
} catch (error) {
  console.error("❌ Error reading or parsing plugin.json:", error);
  process.exit(1);
}
