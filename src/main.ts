import z from "zod";
import { functionReturnDataType, inputDataType } from "./typing";

const myFormSchema = z.object({
  name: z.string().min(1),
  email: z.string(),
});

// Export schemas object
export const schemas = {
  myFormSchema: myFormSchema,
};

export async function TestFunc({
  projectDir,
  values,
}: inputDataType): Promise<functionReturnDataType> {
  let returnData: functionReturnDataType = {
    success: false,
    widgets: null,
    initData: null,
    naviTab: null,
  };
  console.log("TestFunc ran successfully");
  return returnData;
}
