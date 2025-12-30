import { TestFunc } from "./main";

async function runTest() {
  const result = await TestFunc({
    projectDir: "C:\\test\\path",
    values: {}, // Add whatever values you need
  });

  console.log("Result:", result);
}

runTest();
