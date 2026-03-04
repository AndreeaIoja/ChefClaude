import chefClaude from '../src/images/chef-claude-icon.png';

export default function Header()
{
    return (
        <header>
            <img src={chefClaude} alt="chef-claude"></img>
            <h1>Chef Claude</h1>
        </header>
    )
}