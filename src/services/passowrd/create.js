import chalk from "chalk"
import handle from "./handle.js";

async function createPassword(params) {
    console.log(chalk.green("password"))
    const passowrd = await handle();
    console.log(passowrd);
}
export default createPassword;