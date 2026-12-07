export function UserStatus({status})
{
let kiiras="asd"
if(status)
{
   kiiras="Online"
}
else
{
    kiiras="Offline"
}
return(<>
<p>
    {kiiras}
</p>
</>)

}