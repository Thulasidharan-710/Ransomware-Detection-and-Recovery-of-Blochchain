// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Attendance {

    struct Record {
        string name;
        string subject;
        uint timestamp;
    }

    Record[] public records;

    function markAttendance(string memory _name, string memory _subject) public {
        records.push(Record(_name, _subject, block.timestamp));
    }

    function getAttendance() public view returns (Record[] memory) {
        return records;
    }
}