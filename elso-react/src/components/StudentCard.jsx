export function StudentCard({ name, gitHub }) {
    if (gitHub) {
        return <p>{name} - GitHub: Kissp</p>;
    } else {
        return <p>{name} - Nincs GitHub fiókja</p>;
    }
}