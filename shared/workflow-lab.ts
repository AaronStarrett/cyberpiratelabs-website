/** Parallel actions for the standard and alternate conditions in each local demo. */
export const workflowExamples = [
  {
    id: "logistics",
    industry: "Logistics",
    icon: "route",
    source: "Carrier alert",
    event: "A carrier cancels 90 minutes before pickup.",
    condition: "no single truck fits all 18 pallets",
    rule: "Use approved carriers that can deliver Friday. Dispatch handles any added cost over $400.",
    workflows: [
      {
        name: "Rebook the load",
        icon: "route",
        actions: [
          ["Carrier network", "Booked one truck for 18 pallets.", "Booked two trucks for 9 pallets each."],
          ["Dispatch", "Routed the driver to the 10 AM pickup.", "Sent both drivers staggered pickup routes."],
        ],
      },
      {
        name: "Reset the dock",
        icon: "boxes",
        actions: [
          ["Warehouse", "Assigned all 18 pallets to bay 4.", "Split the load across bays 4 and 5."],
          ["Dock calendar", "Reserved bay 4 for 10 AM.", "Reserved bays for 10 and 10:15 AM."],
        ],
      },
      {
        name: "Update the order",
        icon: "report",
        actions: [
          ["Accounting", "Posted the $180 freight adjustment.", "Posted $320 in combined extra freight."],
          ["Customer portal", "Sent a new tracking link and Friday ETA.", "Sent both tracking links and Friday ETAs."],
        ],
      },
    ],
    outcomes: [
      "18 pallets rebooked for Friday delivery. $180 extra.",
      "Two trucks, one Friday delivery window. $320 extra.",
    ],
  },
  {
    id: "construction",
    industry: "Construction",
    icon: "layers",
    source: "Supplier email",
    event: "Tuesday’s steel delivery slips to Thursday.",
    condition: "the crane is unavailable Thursday",
    rule: "Use cleared work areas and approved crane vendors. The project manager handles rental fees above $750.",
    workflows: [
      {
        name: "Rebook equipment",
        icon: "wrench",
        actions: [
          ["Rental portal", "Moved the crane rental to Thursday.", "Booked a matching crane with a backup vendor."],
          ["Purchasing", "Amended the rental order for $200 extra.", "Replaced the rental order for $610 extra."],
        ],
      },
      {
        name: "Reschedule the crew",
        icon: "calendar",
        actions: [
          ["Project schedule", "Moved the steel lift to Thursday at 8 AM.", "Moved the steel lift to Thursday at 1 PM."],
          ["Crew dispatch", "Reassigned Tuesday’s crew to east wing prep.", "Assigned east wing prep until the lift."],
        ],
      },
      {
        name: "Sync the jobsite",
        icon: "chat",
        actions: [
          ["Gate calendar", "Reserved the north gate for 7 AM setup.", "Booked noon access for the backup crane."],
          ["Trade messaging", "Sent the morning lift window to four trades.", "Sent four trades the new afternoon access plan."],
        ],
      },
    ],
    outcomes: [
      "Crew reassigned and Thursday lift booked. $200 extra.",
      "Thursday lift secured with a backup crane. $610 extra.",
    ],
  },
  {
    id: "hospitality",
    industry: "Hospitality",
    icon: "calendar",
    source: "Group cancellation",
    event: "A conference cancels its 40-room block.",
    condition: "only 12 guests chose auto-booking",
    rule: "Book only guests who opted in at their chosen rate. Reservations handles any payment failures.",
    workflows: [
      {
        name: "Fill from the waitlist",
        icon: "review",
        actions: [
          ["Reservations", "Matched 28 guests to their room types.", "Matched 12 guests to their room types."],
          ["Payments", "Collected 28 first-night deposits.", "Collected 12 first-night deposits."],
        ],
      },
      {
        name: "Reopen inventory",
        icon: "layers",
        actions: [
          ["Property system", "Confirmed 28 stays and freed 12 rooms.", "Confirmed 12 stays and freed 28 rooms."],
          ["Channel manager", "Synced 12 vacancies across booking sites.", "Synced 28 vacancies across booking sites."],
        ],
      },
      {
        name: "Prepare for arrivals",
        icon: "mail",
        actions: [
          ["Guest messaging", "Sent 28 confirmations with check-in links.", "Sent 12 confirmations with check-in links."],
          ["Housekeeping", "Scheduled 28 rooms in arrival order.", "Prioritized 12 rooms for the first arrivals."],
        ],
      },
    ],
    outcomes: [
      "28 stays confirmed. The remaining 12 rooms are back on sale.",
      "12 stays confirmed. The remaining 28 rooms are back on sale.",
    ],
  },
  {
    id: "retail",
    industry: "E-commerce",
    icon: "boxes",
    source: "Store price change",
    event: "A $20 price drop affects 60 recent orders.",
    condition: "15 buyers used a $10 coupon",
    rule: "Refund the net difference on orders up to 7 days old. Support handles refunds over $25.",
    workflows: [
      {
        name: "Refund the difference",
        icon: "swap",
        actions: [
          ["Order history", "Matched 60 purchases at full price.", "Separated 45 full-price and 15 coupon orders."],
          ["Payments", "Refunded $20 to each original card.", "Issued 45 refunds of $20 and 15 of $10."],
        ],
      },
      {
        name: "Balance the books",
        icon: "report",
        actions: [
          ["Accounting", "Posted $1,200 in credits against 60 sales.", "Posted $1,050 in credits against 60 sales."],
          ["Reconciliation", "Matched 60 refunds to the $1,200 batch.", "Matched both groups to the $1,050 batch."],
        ],
      },
      {
        name: "Update each buyer",
        icon: "chat",
        actions: [
          ["Customer accounts", "Added a $20 credit note to each order.", "Added individual $10 or $20 credit notes."],
          ["Email", "Sent 60 itemized refund receipts.", "Sent 60 receipts showing each discount."],
        ],
      },
    ],
    outcomes: [
      "60 buyers refunded automatically. $1,200 reconciled.",
      "60 refunds, including 15 coupon adjustments. $1,050 reconciled.",
    ],
  },
] as const;
