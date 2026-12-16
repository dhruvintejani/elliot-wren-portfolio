"use client";
import { ArrowUpRight } from "lucide-react";
const principles = [
 {n:"01",t:"Stay curious",d:"Keep asking better questions. Curiosity makes room for possibilities certainty can miss.",extra:"Curiosity keeps a life open. It invites us to listen longer, look closer and stay willing to be surprised by what we find."},
 {n:"02",t:"Choose the honest thing",d:"The useful answer is not always the comfortable one. Start by telling yourself the truth.",extra:"Honesty is a quiet kind of courage. It gives us a clear place to begin, even when the next step is not yet obvious."},
 {n:"03",t:"Make space",d:"A meaningful life needs room: for rest, for wonder, for people, and for the unexpected.",extra:"Space is not something to fill. It is where new ideas take shape, where we reconnect and where the unexpected can find us."}
];
export function PrinciplesList(){return <div className="values-list">{principles.map(v=><div className="principle-item" key={v.n} tabIndex={0}><div className="value-row"><span>{v.n}</span><h3>{v.t}</h3><p>{v.d}</p><ArrowUpRight className="principle-chevron"/></div><div className="principle-extra"><p>{v.extra}</p></div></div>)}</div>}