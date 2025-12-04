import './search.css';
import {MdSearch} from 'react-icons/md'
export default function SearchBar({handleSearchText}){
    return(<div className='search'>
        <MdSearch className="Search-Icon"/>
        <input onChange={(event)=>
           handleSearchText(event.target.value)
        } type="text" placeholder='type to search...'/>
    </div>) 
};