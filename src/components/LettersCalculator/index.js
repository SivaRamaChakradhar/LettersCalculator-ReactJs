import {Component} from 'react'

import './index.css'

class LettersCalculator extends Component {
  state = {
    searchInput: '',
    count: 0,
  }

  addedText = event => {
    const input = event.target.value
    this.setState({
      searchInput: input,
      count: input.length,
    })
  }

  render() {
    const {searchInput, count} = this.state

    return (
      <div className="bg-container">
        <div className="image-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
          />
        </div>
        <div className="cal-container">
          <h1>Calculate the Letters you enter</h1>
          <form className="input-field">
            <label htmlFor="phraseInput">Enter the phrase</label>
            <input
              id="phraseInput"
              value={searchInput}
              onChange={this.addedText}
              type="text"
              placeholder="Enter the phrase"
            />
            <p className="btn">No.of letters: {count}</p>
          </form>
        </div>
      </div>
    )
  }
}
export default LettersCalculator
