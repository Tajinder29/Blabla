import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// const userfilePath = path.join(__dirname, '../data/user.json');
export const readData=(file)=>{
    const filePath = path.join(process.cwd(), file);
    if(!fs.existsSync(filePath)) return [];
    const fileData=fs.readFileSync(filePath,"utf-8");
     if (!fileData) return [];
    try{
        return JSON.parse(fileData); 
    }
    catch(err){
        console.log(err);
        return [];
    }
}
export const writeData=( file,data)=>{
    const filePath = path.join(process.cwd(), file);
     const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}