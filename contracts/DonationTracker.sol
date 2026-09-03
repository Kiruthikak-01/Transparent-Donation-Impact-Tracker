// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// TODO: Import OpenZeppelin contracts as needed (e.g. Ownable, ReentrancyGuard).
// import "@openzeppelin/contracts/access/Ownable.sol";
// import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title DonationTracker
 * @notice On-chain donation tracking with milestone-based fund release.
 * @dev Core business logic is intentionally left as TODO stubs for learning.
 */
contract DonationTracker {
    // -------------------------------------------------------------------------
    // State variables
    // -------------------------------------------------------------------------

    /// @notice Cumulative amount donated by each address (in wei).
    mapping(address => uint256) public donors;

    /// @notice Total ETH received across all donations (in wei).
    uint256 public totalDonated;

    /// @notice Total ETH released to beneficiaries across all milestones (in wei).
    uint256 public totalReleased;

    /// @notice Represents a funding milestone tied to impact goals.
    struct Milestone {
        string description;
        uint256 targetAmount;
        bool completed;
    }

    /// @notice Ordered list of milestones.
    Milestone[] public milestones;

    // -------------------------------------------------------------------------
    // Events
    // -------------------------------------------------------------------------

    /// @notice Emitted when a donor sends ETH to the contract.
    /// @param donor The address that donated.
    /// @param amount The donation amount in wei.
    event DonationReceived(address indexed donor, uint256 amount);

    /// @notice Emitted when a milestone is marked complete.
    /// @param milestoneId The index of the completed milestone.
    /// @param description The milestone description at time of completion.
    event MilestoneCompleted(uint256 indexed milestoneId, string description);

    /// @notice Emitted when funds are released for a milestone.
    /// @param milestoneId The milestone whose funds were released.
    /// @param amount The amount released in wei.
    /// @param recipient The address that received the funds.
    event FundsReleased(
        uint256 indexed milestoneId,
        uint256 amount,
        address indexed recipient
    );

    // -------------------------------------------------------------------------
    // Donation functions
    // -------------------------------------------------------------------------

    /**
     * @notice Accept an ETH donation and update ledger state.
     * @dev Stage: Donation Flow
     *      - Require msg.value > 0.
     *      - Update donors[msg.sender] and totalDonated.
     *      - Emit DonationReceived.
     */
    function donate() external payable {
        revert("TODO: implement donate()");
    }

    // -------------------------------------------------------------------------
    // Milestone management
    // -------------------------------------------------------------------------

    /**
     * @notice Create a new milestone (owner-only — decide access control yourself).
     * @dev Stage: Milestone Creation
     *      - Restrict to contract owner (or your chosen role).
     *      - Push a new Milestone with completed = false.
     * @param description Human-readable impact goal for this milestone.
     * @param targetAmount Funding threshold (in wei) required before release.
     */
    function createMilestone(
        string calldata description,
        uint256 targetAmount
    ) external {
        revert("TODO: implement createMilestone()");
    }

    /**
     * @notice Mark a milestone complete and release its allocated funds.
     * @dev Stage: Milestone Completion & Fund Release
     *      - Restrict to owner (or your chosen role).
     *      - Verify milestone exists and is not already completed.
     *      - Verify sufficient contract balance / donation thresholds.
     *      - Transfer funds to the intended recipient.
     *      - Set milestone.completed = true; update totalReleased.
     *      - Emit MilestoneCompleted and FundsReleased.
     * @param milestoneId Index of the milestone in the milestones array.
     * @param recipient Address that receives the released funds.
     */
    function completeMilestoneAndRelease(
        uint256 milestoneId,
        address recipient
    ) external {
        revert("TODO: implement completeMilestoneAndRelease()");
    }

    // -------------------------------------------------------------------------
    // View functions
    // -------------------------------------------------------------------------

    /**
     * @notice Return the number of milestones.
     * @dev Stage: Read Contract State
     */
    function getMilestoneCount() external view returns (uint256) {
        revert("TODO: implement getMilestoneCount()");
    }

    /**
     * @notice Return milestone data at a given index.
     * @dev Stage: Read Contract State
     * @param milestoneId Index into the milestones array.
     * @return description Milestone impact description.
     * @return targetAmount Funding target in wei.
     * @return completed Whether funds have been released for this milestone.
     */
    function getMilestone(
        uint256 milestoneId
    )
        external
        view
        returns (
            string memory description,
            uint256 targetAmount,
            bool completed
        )
    {
        revert("TODO: implement getMilestone()");
    }

    /**
     * @notice Return the total amount donated by a specific address.
     * @dev Stage: Read Contract State
     * @param donor The donor address to query.
     */
    function getDonorTotal(address donor) external view returns (uint256) {
        revert("TODO: implement getDonorTotal()");
    }

    /**
     * @notice Return aggregate donation and release totals.
     * @dev Stage: Read Contract State
     * @return donated Total ETH donated (wei).
     * @return released Total ETH released (wei).
     */
    function getTotals()
        external
        view
        returns (uint256 donated, uint256 released)
    {
        revert("TODO: implement getTotals()");
    }
}
