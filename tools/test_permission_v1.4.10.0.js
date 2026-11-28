 "use strict";
const fs=require("fs"),path=require("path");
const root=path.resolve(__dirname,"..");
const html=fs.readFileSync(path.join(root,"public/index.html"),"utf8");
const sw=fs.readFileSync(path.join(root,"public/sw.js"),"utf8");
const checks=[
["app version",html.includes('WM_APP_VERSION = "1.4.10.0"')],
["permission resolver",html.includes("async function wmResolveAccessContext")],
["permission checker",html.includes("window.wmHasPermission=function")],
["permission guard",html.includes("window.wmRequirePermission=function")],
["department group source",html.includes("department.adminGroupId")],
["active group check",html.includes('group.status!=="ACTIVE"')],
["Admin Gudang login",html.includes('["EMPLOYEE","ADMIN_GUDANG"].includes(profile.role)')],
["stock-in guard",html.includes("stockInForm.addEventListener('submit',async e=>{e.preventDefault();if(!window.wmRequirePermission('inventory'))return;")],
["new item dialog guard",html.includes("function openItemDialog(){if(!window.wmRequirePermission('inventory'))return;")],
["edit item dialog guard",html.includes("function openEditItemDialog(id,sourceLocId=null){if(!window.wmRequirePermission('inventory'))return;")],
["central master edit restricted",html.includes("if(item.masterId&&window.wmIsSuperAdmin!==true){showToast('Master Barang Pusat hanya dapat diubah oleh Admin Utama.');return}")],
["add master item to warehouse guard",html.includes("if(!window.wmRequirePermission('inventory'))return;\n      if(!db.locations.length)")],
["stock-out guard",html.includes("stockOutForm.addEventListener('submit',e=>{e.preventDefault();if(!window.wmRequirePermission('transactions'))return;")],
["transaction guard",html.includes("transactionForm.addEventListener('submit',e=>{e.preventDefault();if(!window.wmRequirePermission('transactions'))return;")],
["location create guard",html.includes("locationForm.addEventListener('submit',e=>{e.preventDefault();if(!window.wmRequirePermission('locations'))return;")],
["location delete guard",html.includes("if(!window.wmRequirePermission('locations.delete'))return;")],
["local shipment guard",html.includes("async function commitShipPlan(){\n if(!window.wmRequirePermission('shipping'))return;")],
["local receipt guard",html.includes("function addReceivedStock(x){if(!window.wmRequirePermission('receiving'))return false;")],
["CSV guard",html.includes("if(!window.wmRequirePermission('reports.export'))return;")],
["backup guard",html.includes("if(!window.wmRequirePermission('backup.export'))return;")],
["pending master",html.includes('status:profile.role==="SUPER_ADMIN"?"APPROVED":"PENDING"')],
["master approve API",html.includes("async function wmApproveMasterItem")],
["master delete API",html.includes("async function wmDeleteMasterItem")],
["Admin pending approval UI",html.includes('id="wmMasterPendingRows"') && html.includes("window.wmLoadPendingMasterItems=wmLoadPendingMasterItems")],
["pending query restricted to PENDING",html.includes('where("status","==","PENDING")')],
["approval action is Admin-only",html.includes('window.wmIsSuperAdmin!==true||window.wmEmployeeSession') && html.includes("await wmApproveMasterItem(item.code||item.id)")],
["service worker version",sw.includes("warehouse-manager-shell-v1.4.10.0")]
];
for(const [name,ok] of checks){console.log((ok?"PASS ":"FAIL ")+name);if(!ok)process.exitCode=1;}
console.log(`${checks.filter(x=>x[1]).length}/${checks.length} static checks passed.`);
