export function AgeCheck({ age })
{
return(
    <>
    <p>Belépés {age >= 18 ? 'engedélyezett' : 'nem engedélyezett'}</p>
    
    </>
)

}