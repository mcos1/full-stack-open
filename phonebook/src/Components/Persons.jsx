
const Persons = ({ personsToShow, deletePerson }) => {
    return (
        <div>
            {personsToShow.map(person => (
            <div key={person.id}>
                <h3 key={person.id}>{person.name} {person.number}</h3>
                <button onClick={() => deletePerson(person.id)}>Delete</button>
            </div>
        ))}
        </div>
    )
}

export default Persons