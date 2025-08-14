import React, {Component} from "react";
import CardList from "../Components/CardList";
import SearchBox from '../Components/SearchBox';
import Scroll from '../Components/Scroll';
import '../Containers/App.css';

class App extends Component {   
    
    constructor() {
        super();
        this.state = {
            robots:[],
            searchField:''
        }
    }   

    componentDidMount(){
        //this.setState({robots:robots})
        fetch('https://jsonplaceholder.typicode.com/users').then( response => response.json()).then(users => this.setState({robots:users}))
    }

    onSearchChange = (event) => {
        this.setState({searchField:event.target.value});
    }

    render(){

        return !this.state.robots.length ? 
             <h1 className="tc f1">Loading...</h1>:

            (
                <div>
                    <h1 className="tc f1">Robofriends</h1>      
                    <SearchBox  searchChange = {this.onSearchChange} />
                    <Scroll>
                        <CardList robots={this.state.robots} searchField = {this.state.searchField.toLowerCase()} fillColor = {this.props.randomColor} robotSelect = {this.props.fillArray} />
                    </Scroll>
                </div>
            ); 
        
    }
}

export default App;