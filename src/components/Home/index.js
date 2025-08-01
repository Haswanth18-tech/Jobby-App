import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = () => (
  <>
    <Header />
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-heading">Find The Job That Fits Your Life</h1>
        <div className="image-container" />
        <p className="home-description">
          Millons of people are searching for jobs, salary information, company
          reviews. Find the jobs that fits <br />
          your abilities and potential.
        </p>
        <Link to="/jobs">
          <button className="job-button">Find Jobs</button>
        </Link>
      </div>
    </div>
  </>
)

export default Home
