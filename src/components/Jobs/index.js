import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import JobsCard from '../JobsCard'
import FiltersGroup from '../FiltersGroup'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const jobsapiStatusConstants = {
  initial: 'INTIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgess: 'IN_PROGRESS',
}

class Jobs extends Component {
  state = {
    jobsData: [],
    apiStatus: jobsapiStatusConstants.initial,
    searchInput: '',
    minimumPackage: '',
    employeeTypeList: [],
  }

  componentDidMount() {
    this.getJobsData()
  }

  getJobsData = async () => {
    const {searchInput, minimumPackage, employeeTypeList} = this.state
    console.log(employeeTypeList)
    this.setState({apiStatus: jobsapiStatusConstants.inProgess})
    const cookie = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/jobs?employment_type=${employeeTypeList}&minimum_package=${minimumPackage}&search=${searchInput}`
    const options = {
      headers: {
        Authorization: `Bearer ${cookie}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const updatedData = await data.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobsData: updatedData,
        apiStatus: jobsapiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: jobsapiStatusConstants.failure})
    }
  }

  renderJobInProgressView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderjobSuccessView = () => {
    const {jobsData} = this.state
    const renderJobList = jobsData.length > 0
    return renderJobList ? (
      <div className="all-jobs-container">
        <ul className="jobs-list">
          {jobsData.map(eachOne => (
            <JobsCard jobData={eachOne} key={eachOne.id} />
          ))}
        </ul>
      </div>
    ) : (
      <div className="no-jobs-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-jobs-img"
        />
        <h1 className="no-jobs-heading">No Jobs Found</h1>
        <p className="no-jobs-description">
          We could not find any jobs. Try other filters
        </p>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="jobs-error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png "
        className="jobs-failure-img"
        alt="failure view"
      />
      <h1 className="jobs-failure-heading-text">Oops! Something Went Wrong</h1>
      <p className="jobs-failure-description">
        We cannot seem to find the page you are looking for
      </p>
      <button
        className="jobs-failure-button"
        type="submit"
        onClick={this.getJobsData}
      >
        Retry
      </button>
    </div>
  )

  renderapiStatus = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case jobsapiStatusConstants.success:
        return this.renderjobSuccessView()
      case jobsapiStatusConstants.failure:
        return this.renderFailureView()
      case jobsapiStatusConstants.inProgess:
        return this.renderJobInProgressView()
      default:
        return null
    }
  }

  changeSalary = salaryRangeId => {
    const {minimumPackage} = this.state
    // console.log(salary)
    this.setState({minimumPackage: salaryRangeId}, this.getJobsData)
  }

  changeEmployeeList = type => {
    const {employeeTypeList} = this.state

    const inputNotInList = employeeTypeList.filter(
      eachItem => eachItem === type,
    )
    if (inputNotInList.length === 0) {
      this.setState(
        prevState => ({
          employeeTypeList: [...prevState.employeeTypeList, type],
        }),
        this.getJobsData,
      )
    } else {
      const filteredData = employeeTypeList.filter(
        eachItem => eachItem !== type,
      )
      // console.log(filteredData)

      this.setState({employeeTypeList: filteredData}, this.getJobsData)
    }
  }

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      this.getJobsData()
    }
  }

  render() {
    const {searchInput} = this.state
    return (
      <>
        <Header />
        <div className="jobs-container">
          <FiltersGroup
            employmentTypesList={employmentTypesList}
            salaryRangesList={salaryRangesList}
            changeSearchInput={this.changeSearchInput}
            searchInput={searchInput}
            getJobsData={this.getJobsData}
            changeSalary={this.changeSalary}
            changeEmployeeList={this.changeEmployeeList}
          />
          <div className="profile-filter-container">
            <div className="search-input-jobs-list-container">
              <div className="search-input-container-desktop">
                <input
                  type="search"
                  className="search-input-desktop"
                  placeholder="Search"
                  onChange={this.onSearchInput}
                  onKeyDown={this.onEnterSearchInput}
                />
                <button
                  type="button"
                  data-testid="searchButton"
                  className="search-button-container-desktop"
                  onClick={this.getJobs}
                  value={searchInput}
                >
                  <span className="visually-hidden">Search</span>
                  <BsSearch className="search-icon-desktop" />
                </button>
              </div>
              {this.renderapiStatus()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
