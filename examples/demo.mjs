import {genesis,propose,approve,decide,verify} from "../src/runtime.mjs";
let run=genesis("home",3);
const candidate=propose(run)[0];
// Explicit demo input only: production approval must come from authenticated human authority.
run=decide(run,candidate,approve(candidate));
run=decide(run,candidate,approve(candidate)); // stale, recorded without state mutation
console.log(JSON.stringify({state:run.state,receipts:run.ledger,consistent:verify(run)},null,2));
