import {createEVM} from '@ethereumjs/evm'
import {createAddressFromBigInt,hexToBytes,bytesToBigInt} from '@ethereumjs/util'
import {init,methods} from './code.json'
const root=document.querySelector('#lab'),status=root.querySelector('output'),buttons=[...root.querySelectorAll('button')]
const owner=createAddressFromBigInt(101n),heir=createAddressFromBigInt(102n)
let vm,to,day
async function run(caller,data){
 return vm.runCall({caller,to,data:hexToBytes('0x'+data),gasLimit:5000000n,block:{header:{timestamp:1700000000n+BigInt(day)*86400n,number:1n,gasLimit:30000000n}}})
}
async function call(method,caller=owner,...args){
 return (await run(caller,methods[method]+[1,...args].map(n=>n.toString(16).padStart(64,'0')).join(''))).execResult
}
async function step(action){
 buttons.forEach(b=>b.disabled=true)
 try{
 let message=''
 if(action==='reset'){
 vm=await createEVM();day=0;to=undefined
 const deployment=await run(owner,init)
 to=deployment.createdAddress
 if(!to||deployment.execResult.exceptionError||(await call('registerVault',owner,102,180*86400,30*86400)).exceptionError)throw Error('Deployment failed')
 root.querySelector('code').textContent=to.toString()
 message='Contract deployed. Try claiming early or advance the clock.'
 }else if(action==='advance'){day+=181}
 else if(action==='grace'){day+=30}
 else if(action==='check'){message=(await call('checkIn')).exceptionError?'Check-in rejected.':'Owner checked in. Timer restarted.'}
 else message=(await call('initiateRecovery',heir)).exceptionError?'Early claim blocked by the contract.':'Claim recorded. No files or keys are used in this demo.'
 const result=await call('getVaultStatus')
 if(result.exceptionError)throw Error('Status unavailable')
 let state=Number(bytesToBigInt(result.returnValue))
 status.textContent='Day '+day+' · '+['Active','Grace period','Eligible for recovery','Recovered'][state]+(message?' — '+message:'')
 buttons.forEach(b=>b.disabled=b.value!=='reset'&&state===3)
 }catch(err){console.error(err);status.textContent='Could not run the local contract. Reset to retry.';buttons.find(b=>b.value==='reset').disabled=false}
}
buttons.forEach(b=>b.onclick=()=>step(b.value))
step('reset')
