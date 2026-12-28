// csv installation
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npm install csv-parse

added 1 package, and audited 8 packages in 2s

1 package is looking for funding
  run `npm fund` for details

found 0 vulnerabilities
<!-- csv helper.ts -->
import fs from "fs";
import {parse } from "csv-parse/sync";
export class CsvHelper{
    static readCsv(filePath:string) :Record<string, string>[] {
        return parse(fs.readFileSync(filePath, 'utf-8'),{
            columns:true, // first row as header
            skip_empty_lines:true,
            trim:true,
        }) as Record<string, string>[];
    }
}

// Excel installation
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures> npm install xlsx

added 9 packages, and audited 17 packages in 4s

1 package is looking for funding
  run `npm fund` for details

1 high severity vulnerability

Some issues need review, and may require choosing
a different dependency.

Run `npm audit` for details.
PS C:\Users\A1\Desktop\OpenCartDec2026 -Fixtures>

<!-- ExcelHelper.ts -->
import XLSX from 'xlsx';

export class ExcelHelper{
    static readExcel(filePath:string, sheetName:string) : Record<string, string>[]{
        const workbook = XLSX.readFile(filePath);
        const sheet = workbook.Sheets[sheetName];
        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet, {defval: ""});
    }
}
<!-- JsonHelper.ts -->
import fs from 'fs';

export class JsonHelper{
    static readJson(filePath:string) : Record<string, string>[]{
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
}