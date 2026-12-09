
function Card({ account }) {
    return (
        <div className="card">
            <h2>{account.title}</h2>

            <h1>
                {account.currency}
                {account.amount.toLocaleString("en-IN")}
            </h1>

            <p>{account.description}</p>
        </div>
    );
}

export default Card;
