const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DonationTracker", function () {
  let donationTracker;
  let owner;
  let donor;
  let nonOwner;
  let recipient;

  beforeEach(async function () {
    [owner, donor, nonOwner, recipient] = await ethers.getSigners();

    const DonationTracker = await ethers.getContractFactory("DonationTracker");
    donationTracker = await DonationTracker.deploy();
    await donationTracker.waitForDeployment();
  });

  describe("donate()", function () {
    it("should accept a donation and update donor totals", async function () {
      // TODO: Send ETH via donate() from `donor`.
      // TODO: Assert donors(donor.address) equals the donated amount.
      // TODO: Assert totalDonated equals the donated amount.
      // TODO: Assert contract balance increased accordingly.
    });

    it("should revert when donation value is zero", async function () {
      // TODO: Call donate() with { value: 0 } and expect a revert.
    });

    it("should emit DonationReceived event", async function () {
      // TODO: Donate a non-zero amount.
      // TODO: Assert DonationReceived is emitted with correct donor and amount.
    });
  });

  describe("createMilestone()", function () {
    it("should allow owner to create a milestone", async function () {
      // TODO: Call createMilestone() as owner.
      // TODO: Assert getMilestoneCount() returns 1.
      // TODO: Assert milestone fields match inputs and completed is false.
    });
  });

  describe("completeMilestoneAndRelease()", function () {
    beforeEach(async function () {
      // TODO: Set up milestones and donations needed for release tests.
    });

    it("should revert when called by a non-owner", async function () {
      // TODO: Attempt completeMilestoneAndRelease() from `nonOwner`.
      // TODO: Expect revert (access control).
    });

    it("should complete milestone and release funds to recipient", async function () {
      // TODO: As owner, call completeMilestoneAndRelease() for a valid milestone.
      // TODO: Assert milestone.completed is true.
      // TODO: Assert totalReleased updated.
      // TODO: Assert recipient balance increased.
    });

    it("should revert on double-release of the same milestone", async function () {
      // TODO: Complete and release a milestone once successfully.
      // TODO: Attempt to release the same milestone again.
      // TODO: Expect revert.
    });

    it("should emit MilestoneCompleted and FundsReleased events", async function () {
      // TODO: Complete and release a milestone.
      // TODO: Assert MilestoneCompleted emitted with correct milestoneId.
      // TODO: Assert FundsReleased emitted with correct milestoneId, amount, recipient.
    });
  });

  describe("view functions", function () {
    it("should return correct totals via getTotals()", async function () {
      // TODO: Donate and optionally release funds.
      // TODO: Assert getTotals() returns expected donated and released values.
    });

    it("should return donor total via getDonorTotal()", async function () {
      // TODO: Donate from `donor`.
      // TODO: Assert getDonorTotal(donor.address) matches donation amount.
    });
  });
});
