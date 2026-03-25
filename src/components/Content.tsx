import Overview from "./Overview"
import Features from "./Features"
import Architecture from "./Architecture"
import TechStack from "./TechStack"
import Installation from "./Installation"
import Help from "./Help"

export default function Content() {
  return (
    <div className="space-y-32">

      <Overview/>
      <Features/>
      <Architecture/>
      <TechStack/>
      <Installation/>
      <Help/>

    </div>
  )
}
