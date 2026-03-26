import prompt from 'prompt'
import promptSchemasMain from './prompts-schemas/schema_main.js';
import createQRCode from './services/qr-code/create.js';

import createPassword from './services/passowrd/create.js';


async function main() {
    prompt.start();
    prompt.get(promptSchemasMain, async(err, choose) => {
        if(choose.select == "1" ) await createQRCode();
        if(choose.select == "2" ) await createPassword();
    })
    
    
}

main()