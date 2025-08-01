import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import './index.css'

const profileapiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Profile extends Component {
  state = {
    profileData: [],
    apiStatus: profileapiStatusConstants.initial,
  }

  componentDidMount() {
    this.getProfileData()
  }

  getProfileData = async () => {
    this.setState({apiStatus: profileapiStatusConstants.inProgress})
    const token = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const fetchedData = await response.json()
      const profileData = {
        name: fetchedData.profile_details.name,
        profileImageUrl: fetchedData.profile_details.profile_image_url,
        shortBio: fetchedData.profile_details.short_bio,
      }

      this.setState({
        profileData,
        apiStatus: profileapiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: profileapiStatusConstants.failure})
    }
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderfailureView = () => (
    <div className="failure-view-container">
      <button
        className="failure-btn"
        type="submit"
        onClick={this.getProfileData}
      >
        Retry
      </button>
    </div>
  )

  renderProfileSuccessView = () => {
    const {profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData
    return (
      <div className="bg-container">
        <img src={profileImageUrl} alt="profile" className="image" />
        <h1 className="profile-heading">{name}</h1>
        <p className="description">{shortBio}</p>
      </div>
    )
  }

  renderprofileDetails = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case profileapiStatusConstants.success:
        return this.renderProfileSuccessView()
      case profileapiStatusConstants.failure:
        return this.renderfailureView()
      case profileapiStatusConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="profile-background-container">
        {this.renderprofileDetails()}
      </div>
    )
  }
}

export default Profile
