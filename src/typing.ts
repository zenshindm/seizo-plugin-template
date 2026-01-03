import { z } from "zod";

const tablePluginSchema = z.object({
  name: z.string(),
  widgetType: z.literal("table"),
  tableColInfo: z.array(
    z.object({
      name: z.string(),
      headerLabel: z.string(),
      type: z.enum(["text", "img", "btn"]),
      btnLabel: z.string().nullable(),
    })
  ),
});

const displayImgPluginSchema = z.object({
  name: z.string(),
  widgetType: z.literal("displayImg"),
});

export type inputDataType = {
  projectDir: string;
  values: Record<string, any>;
};

const inputWidgetSchema = z.object({
  label: z.string(),
  widget: z.union([
    z.literal("input"),
    z.literal("TextArea"),
    z.literal("vid"),
    z.literal("img"),
    z.literal("editor"),
    z.literal("code"),
  ]),
  name: z.string(),
});

const imageWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("img"),
  name: z.string(),
});

const pluginDisabledSchema = z.object({
  label: z.string(),
  widget: z.literal("disabled"),
  name: z.string(),
});

const tablePluginWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("table"),
  name: z.string(),
});

const titleWidgetSchema = z.object({
  widget: z.literal("title"),
  label: z.string(),
});

const dividerWidgetSchema = z.object({
  widget: z.literal("divider"),
});

const paragraphWidgetSchema = z.object({
  widget: z.literal("paragraph"),
  label: z.string(),
});

const hiddenInputWidgetSchema = z.object({
  widget: z.literal("hiddenInput"),
  name: z.string(),
});

const centerTitleWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("centerTitle"),
});

const centerParaWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("centerPara"),
});

const centerButtonWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("centerButton"),
  name: z.string(),
});

const displayImgWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("displayImg"),
  name: z.url(),
});

const listThumbnailWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("listThumbnail"),
  name: z.string(),
});

const optionWidgetSchema = z.object({
  label: z.string(),
  widget: z.literal("option"),
  name: z.string(),
  option: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    })
  ),
});

export type ArrayWidget = {
  label: string;
  widget: "array";
  name: string;
  arrayWidget: (InputWidget | OptionWidget | ImageWidget | ArrayWidget)[];
};

export const arrayWidgetSchema: z.ZodSchema<ArrayWidget> = z.lazy(() =>
  z.object({
    label: z.string(),
    widget: z.literal("array"),
    name: z.string(),
    arrayWidget: z.array(
      z.union([
        inputWidgetSchema,
        optionWidgetSchema,
        imageWidgetSchema,
        arrayWidgetSchema,
      ])
    ),
  })
);

export const propWigetSchema = z.union([
  inputWidgetSchema,
  optionWidgetSchema,
  imageWidgetSchema,
  arrayWidgetSchema,
  pluginDisabledSchema,
  tablePluginWidgetSchema,
  titleWidgetSchema,
  dividerWidgetSchema,
  paragraphWidgetSchema,
  centerButtonWidgetSchema,
  displayImgWidgetSchema,
  listThumbnailWidgetSchema,
  hiddenInputWidgetSchema,
  centerTitleWidgetSchema,
  centerParaWidgetSchema,
]);

const pluginTabsSchema = z.object({
  title: z.string().nullable(),
  description: z.string().nullable(),
  widget: z.array(propWigetSchema),
  schemaName: z.string().nullable(),
  initFuncName: z.string().nullable(),
  submitFuncName: z.string().nullable(),
});

const pluginlistOfTabs = z.array(
  z.object({
    tabName: z.string(),
    ...pluginTabsSchema.shape,
  })
);

export const CompTypeSchema = z.object({
  componentName: z.string(),
  componentModule: z.string(),
  componentImg: z.string(),
  data: z.any(),
  props: z.array(propWigetSchema),
});

export const listOfCompArraySchema = z.array(CompTypeSchema);

export const mutliPageTypeSchema = z.object({
  pageName: z.string(),
  pageTitle: z.string(),
  pageDescription: z.string(),
  pageLayout: z.string(),
  pageImage: z.string().nullable(),
  compData: listOfCompArraySchema,
});

export const layoutschema = z.array(
  z.object({
    label: z.string(),
    value: z.string(),
  })
);

export const listOfCompNLayoutSchema = z.object({
  layouts: layoutschema,
  components: listOfCompArraySchema,
});

const renamedFileSchema = z.object({
  oldName: z.string(),
  newName: z.string(),
});

const naviDataReturnSchema = z.object({
  tabNo: z.number().nullable(),
  carryData: z.any().nullable(),
});

export const functionReturnDataSchema = z.object({
  success: z.boolean(),
  widgets: z
    .array(
      z.union([
        tablePluginSchema,
        displayImgPluginSchema,
        listThumbnailWidgetSchema,
      ])
    )
    .nullable(),
  initData: z.any().nullable(),
  naviTab: naviDataReturnSchema.nullable(),
});

export const installPluginSchema = z.object({
  pluginUid: z.string(),
  pluginName: z.string(),
  pluginVersion: z
    .string()
    .regex(/^\d+\.\d+\.\d+$/, "Must be a valid semantic version (e.g., 1.0.0)"),
  pluginStatus: z.enum(["installed", "active", "deactive"]),
  pluginSource: z.enum(["local", "github", "private"]),
  pluginRemotePath: z.string(),
});

export const folderPluginInfoSchema = z.object({
  pluginUid: z.string(),
  pluginName: z.string(),
  pluginVersion: z
    .string()
    .regex(/^\d+\.\d+\.\d+$/, "Must be a valid semantic version (e.g., 1.0.0)"),
  pluginRequireVersionAtLeast: z
    .string()
    .regex(/^\d+\.\d+\.\d+$/, "Must be a valid semantic version (e.g., 1.0.0)"),
  pluginNpmPackageDep: z.array(z.string()).nullable(),
  pluginNpmPackageDevDep: z.array(z.string()).nullable(),
  pluginPage: z.array(mutliPageTypeSchema).nullable(),
  pluginAddAvailableComp: listOfCompNLayoutSchema.nullable(),
  pluginActivate: pluginTabsSchema,
  pluginTabs: pluginlistOfTabs,
  renamedComponentFiles: z.array(renamedFileSchema),
  renamedLayoutFiles: z.array(renamedFileSchema),
});
export type installPlugin = z.infer<typeof installPluginSchema>;

export type InputWidget = z.infer<typeof inputWidgetSchema>;
export type OptionWidget = z.infer<typeof optionWidgetSchema>;
export type ImageWidget = z.infer<typeof imageWidgetSchema>;

export type functionReturnDataType = z.infer<typeof functionReturnDataSchema>;
