export function Login({isLoggedin})
{
    return(
        <>
        <p>{isLoggedin ? 'Sikeres bejelentkezés' : 'Bejelentkezés sikertelen'}</p>
        </>
    )
}