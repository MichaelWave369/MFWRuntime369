import {genesis, propose, approve, decide, verify} from "../src/runtime.mjs";

function testSuite() {
  const passed=[];
  const check=(name,fn)=>{if(!fn()) throw new Error(name);passed.push(name);};
  const g=genesis("home",2);
  const p=propose(g)[0];
  const committed=decide(g,p,approve(p));
  check("genesis",()=>g.state.load===0&&g.state.head===0&&verify(g));
  check("bounded candidates",()=>propose(g).length===1&&p.delta===1&&propose(genesis("x",2,2))[0].delta===-1);
  check("immutable state",()=>Object.isFrozen(g.state)&&Object.isFrozen(committed.ledger[0])&&g.state.load===0);
  check("approved transition",()=>committed.state.load===1&&committed.state.revision===1&&committed.ledger[0].outcome==="COMMITTED");
  check("identity and capacity preserved",()=>committed.state.identity==="home"&&committed.state.capacity===2);
  const denied=decide(g,p);
  check("missing approval denies",()=>denied.state.load===0&&denied.state.revision===0&&denied.ledger[0].outcome==="NOT_APPROVED");
  const stale=decide(denied,p,approve(p));
  check("denial advances head and prevents stale approval",()=>stale.ledger[1].outcome==="STALE"&&stale.state.load===0);
  const tooLow={base:g.state,delta:-1};
  check("bounds reject even approved candidate",()=>decide(g,tooLow,approve(tooLow)).ledger[0].outcome==="INVARIANT_REJECTED");
  const pp=propose(committed);
  check("approval bound to exact candidate",()=>decide(committed,pp[0],approve(pp[1])).ledger.at(-1).outcome==="NOT_APPROVED");
  const foreign=propose(genesis("foreign",2))[0];
  check("foreign state rejected",()=>decide(g,foreign,approve(foreign)).ledger[0].outcome==="STALE");
  check("replay mixed outcomes",()=>verify(stale)&&verify(committed));
  const tampered=JSON.parse(JSON.stringify(committed));tampered.ledger[0].outcome="NOT_APPROVED";
  check("replay detects inconsistent receipt",()=>!verify(tampered));
  const tamperedState=JSON.parse(JSON.stringify(committed));tamperedState.state.load=0;
  check("replay detects inconsistent final state",()=>!verify(tamperedState));
  let run=g;for(let n=0;n<256;n++)run=decide(run,propose(run)[0]);
  check("bounded session",()=>propose(run).length===0&&verify(run)&&run.state.head===256);
  check("budget rejects continuation",()=>{try{decide(run,p);return false;}catch(e){return e instanceof RangeError;}});
  check("invalid genesis rejected",()=>{try{genesis("x",0);return false;}catch(e){return e instanceof TypeError;}});
  check("malformed approval rejected",()=>{try{decide(g,p,{decision:"approve"});return false;}catch(e){return e instanceof TypeError;}});
  return passed;
}

for (const name of testSuite()) console.log("PASS "+name);
