
import style from './Recomendation.module.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Exercise from './Exercise';
function Recomendation() {
    return (
        <>
            <div className={`card text-bg-dark ${style.Recommendation}`}>
                <img src="https://i.pinimg.com/1200x/53/ad/a4/53ada4ef7eae03d38157042cd5c24f66.jpg" className="card-img" alt="..." />
                <div className="card-img-overlay">
                    <h1 className="card-title">Recommendation</h1>
                    <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                    <p className="card-text"><small>Last updated 3 mins ago</small></p>
                </div>
            </div>
            <h2>Helllo World</h2>

            <Exercise></Exercise>




        </>
    )
}

export default Recomendation;