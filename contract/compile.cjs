const fs=require('fs'),solc=require('solc')
const input={language:'Solidity',sources:{'AevumVault.sol':{content:fs.readFileSync('AevumVault.sol','utf8')}},settings:{evmVersion:'cancun',optimizer:{enabled:true},outputSelection:{'*':{'*':['evm.bytecode.object','evm.methodIdentifiers']}}}}
let c=JSON.parse(solc.compile(JSON.stringify(input))).contracts['AevumVault.sol'].AevumVault.evm
fs.writeFileSync('code.json',JSON.stringify({init:c.bytecode.object,methods:Object.fromEntries(Object.entries(c.methodIdentifiers).map(([k,v])=>[k.split('(')[0],v]))}))
