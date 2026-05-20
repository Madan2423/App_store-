import "./AppItem.css"

const AppItem = props => {
    const {appDetails} = props 
    const {appName,imageUrl} = appDetails
    return(
        <li className="list2">
            <img src={imageUrl} alt={appName} className="img2"/>
            <p>{appName}</p>
        </li>
    )
}

export default AppItem