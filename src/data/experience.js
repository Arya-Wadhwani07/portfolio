// Work history, newest first. Wrap a phrase in **double asterisks** to highlight it.

export const experience = [
  {
    company: "Hewlett Packard Enterprise",
    role: "Software Engineer I",
    stamp: "5 P0 bugs caught",
    period: "Feb 2024 - Jul 2025",
    place: "Bangalore, India",
    summary:
      "Storage systems team for HPE Alletra MP. I worked on physical hardware in data centers and labs, writing C for OS-level code and Python for automation. Started as an intern, then joined full-time.",
    points: [
      "Led a 3-person team that automated failure tests (drives, enclosures, memory, nodes, cables) in Python and C, cutting manual test-suite time by **about 48%**. The tooling is used by **about 40 QA and developer teammates** in the US.",
      "Found **about 25 critical bugs (5 P0, 10 P1)** on 2- to 8-node systems over iSCSI, Fibre Channel and NVMe over TCP.",
      "Helped scale storage clusters **from 8 to 16 nodes (6 PB+)** with REST APIs and real-time observability dashboards.",
      "**Halved hardware replacement time** across 3 node types with a Python tool.",
      "Cut documentation search time **about 36%** with a GPT-3.5 RAG chatbot that answers in **under 1.2 s**.",
    ],
    stack: ["Python", "C", "REST APIs", "Linux", "Kubernetes", "RAG", "OpenAI API"],
    // Shown in an expandable "Inside the test lab" panel.
    lab: [
      ["Cluster sizes", ["2-node", "3-node", "4-node", "8-node", "Switched", "Switchless"]],
      ["Enclosures", ["1 JBOF", "2 JBOF", "4 JBOF"]],
      ["Protocols", ["SCSI", "iSCSI", "Fibre Channel", "NVMe over TCP"]],
      ["Failures injected", ["Drives", "Enclosures", "Memory (DIMM)", "Nodes", "Cables", "Switches", "Motherboard battery"]],
      ["Recovery paths tested", ["Node and JBOF failover", "Chunklet relocation", "Shadow copy", "Deep copy", "Controller takeover"]],
      ["Hardware", ["Marvell NICs", "Broadcom NICs", "4 NVMe over TCP cards"]],
      ["Releases", ["R3, R4, R5 and R6 beta testing"]],
    ],
  },
  {
    company: "Workflo",
    role: "Chief Technology Officer",
    stamp: "Startup",
    period: "Feb 2023 - Aug 2023",
    place: "Startup, remote",
    summary:
      "Co-ran a startup that automated CRM pipelines across Zoho, Salesforce and HubSpot.",
    points: [
      "Built HubSpot, Zapier and Salesforce automation for our client BluMountain, an account worth **about INR 1 lakh per month**.",
      "Kept data consistent **across 3 platforms** through backend REST API workflows.",
    ],
    stack: ["REST APIs", "HubSpot", "Zapier", "Salesforce", "Zoho"],
  },
  {
    company: "Ezyfyi.tech",
    role: "Full-Stack Developer (freelance)",
    period: "Jul 2022 - Jan 2023",
    place: "Remote",
    summary: "Shipped shipping-carrier integrations and bot backends for an early-stage startup.",
    points: [
      "Integrated the **FedEx and DHL APIs** for shipment workflows.",
      "Built the backend for a **Discord bot**.",
    ],
    stack: ["REST APIs", "JavaScript"],
  },
  {
    company: "HPE Catch Them Young",
    role: "Program participant",
    period: "2022 - 2023",
    place: "Hewlett Packard Enterprise",
    summary:
      "Built a GPT-3.5 chatbot for HPE Alletra and Primera documentation, the first version of the RAG chatbot I later shipped at HPE.",
    points: [],
    stack: ["Python", "OpenAI API"],
  },
];
