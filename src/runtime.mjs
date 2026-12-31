// MFWRuntime369 R01 — offline reference model, no I/O or authentication.
function validState(s) {
  if (!s || typeof s.identity !== "string" || !/^[a-zA-Z0-9_-]{1,32}$/.test(s.identity) ||
      !Number.isInteger(s.capacity) || s.capacity < 1 || s.capacity > 100 ||
      !Number.isInteger(s.load) || s.load < 0 || s.load > s.capacity ||
      !Number.isInteger(s.head) || s.head < 0 || s.head > 256 ||
      !Number.isInteger(s.revision) || s.revision < 0 || s.revision > s.head)
    throw new TypeError("Invalid Mountain state");
  return {identity:s.identity,capacity:s.capacity,load:s.load,head:s.head,revision:s.revision};
}

function genesis(identity, capacity, load=0) {
  const state=validState({identity,capacity,load,head:0,revision:0});
  return freeze({initial:state,state,ledger:[]});
}

function freeze(o) {
  if (o && typeof o === "object" && !Object.isFrozen(o)) {
    for (const v of Object.values(o)) freeze(v);
    Object.freeze(o);
  }
  return o;
}

function proposal(p) {
  if (!p || ![-1,1].includes(p.delta)) throw new TypeError("Invalid candidate delta");
  const base=validState(p.base);
  return {base,delta:p.delta};
}

function key(p) { return JSON.stringify(proposal(p)); }

function propose(run) {
  const base=validState(run.state);
  if (base.head>=256) return [];
  return freeze([-1,1].filter(delta=>base.load+delta>=0 && base.load+delta<=base.capacity).map(delta=>({base:{...base},delta})));
}

function approve(p) {
  // An explicit demonstration attestation, NOT authentication or an access-control system.
  return freeze({decision:"approve",proposalKey:key(p)});
}

function decide(run, input, approval=null) {
  const before=validState(run.state);
  if (!Array.isArray(run.ledger) || run.ledger.length!==before.head) throw new TypeError("Invalid ledger length");
  if (before.head>=256) throw new RangeError("Session budget exhausted");
  const candidate=proposal(input);
  if (approval!==null && (!approval || approval.decision!=="approve" || typeof approval.proposalKey!=="string" || approval.proposalKey.length>512)) throw new TypeError("Invalid approval");
  const attestation=approval===null?null:{decision:"approve",proposalKey:approval.proposalKey};
  let outcome="COMMITTED";
  if(JSON.stringify(candidate.base)!==JSON.stringify(before)) outcome="STALE";
  else if(before.load+candidate.delta<0 || before.load+candidate.delta>before.capacity) outcome="INVARIANT_REJECTED";
  else if(attestation?.proposalKey!==key(candidate)) outcome="NOT_APPROVED";
  const after={...before,head:before.head+1};
  if(outcome==="COMMITTED"){after.load+=candidate.delta;after.revision++;}
  const receipt={sequence:after.head,candidate,attestation,outcome,before,after};
  return freeze({initial:validState(run.initial),state:after,ledger:[...run.ledger,receipt]});
}

function verify(run) {
  try {
    const i=validState(run.initial);
    if(i.head!==0 || i.revision!==0 || !Array.isArray(run.ledger) || run.ledger.length>256) return false;
    let replay=genesis(i.identity,i.capacity,i.load);
    for(const receipt of run.ledger){
      replay=decide(replay,receipt.candidate,receipt.attestation);
      if(JSON.stringify(replay.ledger.at(-1))!==JSON.stringify(receipt)) return false;
    }
    return JSON.stringify(replay.state)===JSON.stringify(run.state);
  } catch {return false;}
}

export {genesis, propose, approve, decide, verify, key};
