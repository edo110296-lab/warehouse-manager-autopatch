// CI-only trigger: revalidate partial package after workflow validator fix.
// CI-only regression checks for release baseline v1.4.10.0. This file is excluded from the app patch archive.
"use strict";
const fs=require("fs"),path=require("path");
const root=path.resolve(__dirname,"..");
const normalize=text=>text.replace(/\r\n/g,"\n");
const html=normalize(fs.readFileSync(path.join(root,"public/index.html"),"utf8"));
const sw=normalize(fs.readFileSync(path.join(root,"public/sw.js"),"utf8"));
const manifestDir=path.join(root,"patches","partial-updates");
const manifestFiles=fs.existsSync(manifestDir)?fs.readdirSync(manifestDir).filter(name=>name.endsWith(".json")):[];
const manifests=manifestFiles.map(name=>JSON.parse(fs.readFileSync(path.join(manifestDir,name),"utf8")));
const expectedVersion=manifests.map(item=>item.targetVersion).filter(Boolean).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).at(-1)||"1.4.10.0";
const checks=[
["app version",html.includes(`WM_APP_VERSION = "${expectedVersion}"`)],
["permission resolver",html.includes("async function wmResolveAccessContext")],
["permission checker",html.includes("window.wmHasPermission=function")],
["permission guard",html.includes("window.wmRequirePermission=function")],
["account group source",html.includes('if(!profile.adminGroupId || profile.adminGroupStatus!=="ACTIVE")') && html.includes("Array.isArray(profile.adminPermissions)") && !html.includes('doc(firestore,"adminGroups",profile.adminGroupId)')],
["account group stored in context",html.includes("groupId:profile.adminGroupId")],
["department no longer supplies effective group",!html.includes(`groupSnap=await getDoc(doc(firestore,"adminGroups",department.adminGroupId))`)],
["active group snapshot check",html.includes('profile.adminGroupStatus!=="ACTIVE"')],
["account profile listener",html.includes('onSnapshot(doc(firestore,"users",uid)')],
["profile listener checks assignment",html.includes('profile.adminGroupId!==groupId')],
["department listener checks active state and name",html.includes('snap.data().status!=="ACTIVE"||(departmentName&&snap.data().name!==departmentName)')],
["profile listener checks approval",html.includes('profile.status!=="APPROVED"')],
["no operational group listener",!html.includes('onSnapshot(doc(firestore,"adminGroups",groupId)')],
["department group selector removed",!html.includes("id=\"wmDepartmentAdminGroup\"")],
["Admin Gudang login",html.includes('["EMPLOYEE","ADMIN_GUDANG"].includes(profile.role)')],
["account assignment includes both roles",html.includes('.filter(user=>["EMPLOYEE","ADMIN_GUDANG"].includes(user.role))')],
["account assignment revalidates user",html.includes('freshUser.data().status!=="APPROVED"')],
["account assignment revalidates active group",html.includes('freshGroup.data().status!=="ACTIVE"')],
["account assignment copies permission snapshot",html.includes("adminGroupStatus:\"ACTIVE\",adminPermissions:assignedPermissions")],
["assigned groups cannot be edited",html.includes('where("adminGroupId","==",wmAdminGroupEditingId)')],
["assigned groups cannot be deactivated",html.includes('where("adminGroupId","==",group.id)')],
["stock-in guard",html.includes("stockInForm.addEventListener('submit',async e=>{e.preventDefault();if(!window.wmRequirePermission('transactions.in.create'))return;")],
["new item dialog guard",html.includes("function openItemDialog(){const activeView=document.querySelector('.view.active')?.id;") && html.includes("if(!window.wmRequirePermission(wmItemFormAction))return;")],
["edit item dialog guard",html.includes("function openEditItemDialog(id,sourceLocId=null){if(!window.wmRequirePermission('inventory.item.edit'))return;")],
["central master edit restricted",html.includes("if(item.masterId&&window.wmIsSuperAdmin!==true){showToast('Master Barang Pusat hanya dapat diubah oleh Admin Utama.');return}")],
["add master item to warehouse guard",html.includes("if(!window.wmRequirePermission('inventory.item.create'))return;\n      if(!db.locations.length")],
["stock-out guard",html.includes("stockOutForm.addEventListener('submit',e=>{e.preventDefault();if(!window.wmRequirePermission('transactions.out.create'))return;")],
["transaction guard",html.includes("transactionForm.addEventListener('submit',e=>{e.preventDefault();const type=txType.value;if(!window.wmRequirePermission(type==='in'?'transactions.in.create':type==='move'?'transactions.move.create':'transactions.out.create'))return;")],
["location create guard",html.includes("locationForm.addEventListener('submit',e=>{e.preventDefault();if(!window.wmRequirePermission('locations.location.create'))return;")],
["location delete guard",html.includes("if(!window.wmRequirePermission('locations.location.delete'))return;")],
["local shipment guard",html.includes("async function commitShipPlan(){\n if(!window.wmRequirePermission('shipping.create'))return;")],
["local receipt guard",html.includes("function addReceivedStock(x){if(!window.wmRequirePermission('receiving.accept'))return false;")],
["CSV guard",html.includes("if(!window.wmRequirePermission('reports.export'))return;")],
["backup guard",html.includes("if(!window.wmRequirePermission('reports.backup.export'))return;")],
["pending master",html.includes('status:profile.role==="SUPER_ADMIN"?"APPROVED":"PENDING"')],
["master approve API",html.includes("async function wmApproveMasterItem")],
["approval atomically requires PENDING",html.includes('if(snap.data().status!=="PENDING") throw new Error("Barang tidak berstatus PENDING.")')],
["master delete API",html.includes("async function wmDeleteMasterItem")],
["delete atomically requires PENDING",html.includes('if(snap.data().status!=="PENDING") throw new Error("Hanya pengajuan PENDING yang dapat dihapus dari antrean.")') && html.includes('tx.delete(ref)')],
["Admin pending approval UI",html.includes('id="wmMasterPendingRows"') && html.includes("window.wmLoadPendingMasterItems=wmLoadPendingMasterItems")],
["pending query restricted to PENDING",html.includes('where("status","==","PENDING")')],
["approval action is Admin-only",html.includes('window.wmIsSuperAdmin!==true||window.wmEmployeeSession') && html.includes("await wmApproveMasterItem(item.code||item.id)")],
["service worker version",sw.includes(`warehouse-manager-shell-v${expectedVersion}`)]
];
for(const [name,ok] of checks){console.log((ok?"PASS ":"FAIL ")+name);if(!ok)process.exitCode=1;}
console.log(`${checks.filter(x=>x[1]).length}/${checks.length} static checks passed.`);
