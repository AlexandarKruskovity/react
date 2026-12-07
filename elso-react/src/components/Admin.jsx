import { ControlPanel } from "./ControlPanel"
import { UserModifications } from "./UserMod"

export function Admin({isAdmin})
{
if(isAdmin)
    {
        return(<>
            <ControlPanel></ControlPanel>
            <UserModifications></UserModifications>
        </>)
    }
else{
 return <p>Nincs jogosultságod</p>

}


}