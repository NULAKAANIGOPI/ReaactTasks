import React, { Component } from 'react';
import './StateEx.css';
export default class StateEx extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
        }
    }
    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 })
    }
    handleDecrement = () => {
        if (this.state.count > 0) {
            this.setState({ count: this.state.count - 1 })
        }
    }
    handleReset = () => {
        this.setState({ count: 0 });
    }
    render() {
        return (
            <div className="container">
                <div className="card">

                    <h2 className="heading">
                        STATE TASK USING CLASS COMPONENT
                    </h2>

                    <h3 className="title">
                        Counter Application
                    </h3>

                    <p className="label">Current Count</p>

                    <h1 className="number">
                        {this.state.count}
                    </h1>

                    <div className='abc'>
                        <button className="increment" onClick={this.handleIncrement}>
                            + Increment
                        </button>

                        <button className="decrement" onClick={this.handleDecrement}>
                            - Decrement
                        </button>

                        <button className="reset" onClick={this.handleReset}>
                            Reset
                        </button>
                    </div>

                </div>
            </div>
        )
    }
}