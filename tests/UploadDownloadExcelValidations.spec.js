const ExcelJs = require("exceljs")
const {test,expect} = require("@playwright/test")



// spliting into two functions , read one and write one

async function writeExcel(path,replaceValue,searchValue,change){
const Workbook = new ExcelJs.Workbook();
await Workbook.xlsx.readFile(path);
const worksheet= Workbook.getWorksheet("Sheet1");

 const output=await readExcel(worksheet,searchValue);

  const cell = worksheet.getCell(output.row,output.column+change.columnChange);
  cell.value =replaceValue;
  await Workbook.xlsx.writeFile(path);

}

async function readExcel(worksheet,searchValue){
     
let output ={row:-1,column:-1};

worksheet.eachRow((row,rowNumber)=>{
    row.eachCell((cell,colNumber)=>{
        if(cell.value==searchValue){
            output.row =rowNumber;
            output.column=colNumber;
        }
    })
})
return output;
}


//npx playwright test --grep @Web   this run test under @ Web group

test("@Web Upload & download excel validation", async({page})=>{
 await page.goto("https://rahulshettyacademy.com/upload-download-test/");
 const downloadPromise = page.waitForEvent('download');
 await page.getByRole('button',{name:'Download'}).click();
 const download = await downloadPromise;
 // Save into Windows Downloads folder
const filePath = "C:/Users/kuday/Downloads/download.xlsx";

await download.saveAs(filePath);
  writeExcel("C:\\Users\\kuday\\Downloads\\download.xlsx",127,"Banana",{columnChange:2});
  await page.locator("#fileinput").click();
  await page.locator("#fileinput").setInputFiles("C:\\Users\\kuday\\Downloads\\download.xlsx"); //upload file works only when the tag has type=file
  const textLocator = page.getByText("Banana");
  const disiredrow = await page.getByRole("row").filter({has:textLocator});
  await expect(disiredrow.locator("#cell-4-undefined")).toContainText('127');
  
})
