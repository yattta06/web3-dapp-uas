pragma solidity ^0.8.19;

contract DonationTracker {
    struct Transaction {
        address from;
        address to;
        uint256 amount;
        uint256 timestamp;
        string description;
    }
    
    Transaction[] public transactions;
    address public owner;
    
    event DonationReceived(address indexed donor, uint256 amount, string message);
    
    constructor() {
        owner = msg.sender;
    }
    
    function donate(string memory _description) public payable {
        require(msg.value > 0, "Donation amount must be greater than 0");
        
        transactions.push(Transaction({
            from: msg.sender,
            to: address(this),
            amount: msg.value,
            timestamp: block.timestamp,
            description: _description
        }));
        
        emit DonationReceived(msg.sender, msg.value, _description);
    }
    
    function getTransactions() public view returns (Transaction[] memory) {
        return transactions;
    }
    
    function getTransactionCount() public view returns (uint256) {
        return transactions.length;
    }
    
    function withdraw() public {
        require(msg.sender == owner, "Only owner can withdraw");
        payable(owner).transfer(address(this).balance);
    }
    
    function getBalance() public view returns (uint256) {
        return address(this).balance;
    }
}