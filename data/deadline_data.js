window.PROPOSAL_DEADLINES = {
  "source": "all",
  "updated_at": "2026-12-29T02:51:48+00:00",
  "scrape_warnings": [
    {
      "facility": "ORNL",
      "script": "scripts/scrape_ornl.py",
      "data_file": "data/ornl_proposal_calls.json",
      "exit_code": 1,
      "used_existing_data": true,
      "checked_at": "2026-12-29T02:51:37+00:00",
      "message": "Error: Could not find a General User Proposal Call with a deadline sentence."
    },
    {
      "facility": "SPring-8",
      "script": "scripts/scrape_spring8.py",
      "data_file": "data/spring8_proposal_calls.json",
      "exit_code": 1,
      "used_existing_data": true,
      "checked_at": "2026-12-29T02:51:38+00:00",
      "message": "Error: HTTP Error 503: Service Unavailable"
    },
    {
      "facility": "APS",
      "script": "scripts/scrape_aps.py",
      "data_file": "data/aps_proposal_calls.json",
      "exit_code": 1,
      "used_existing_data": true,
      "checked_at": "2026-12-29T02:51:43+00:00",
      "message": "Warning: could not update APS data; keeping existing data/aps_proposal_calls.json."
    }
  ],
  "proposal_calls": [
    {
      "facility": "ANSTO Australian Centre for Neutron Scattering",
      "call_type": "ACNS & NDF Merit Access Proposal",
      "title": "ACNS & NDF Merit Access Proposal",
      "status": "open",
      "deadline_text": "15 September 2026 for beamtime & deuteration capabilities between February 2027 - July 2027",
      "deadline_date": "2026-09-15",
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://www.ansto.gov.au/facilities/australian-centre-for-neutron-scattering/call-for-proposals",
      "fetched_at": "2026-12-29T02:51:40+00:00"
    },
    {
      "facility": "ORNL Neutron Sciences",
      "call_type": "General User Proposal Call",
      "title": "2027-A General User Proposal Call",
      "status": "open",
      "deadline_text": "September 23, 2026, 12pm noon Eastern time",
      "deadline_date": "2026-09-23",
      "deadline_time": "12:00",
      "timezone": "Eastern time",
      "source_url": "https://neutrons.ornl.gov/users/proposal-calls",
      "fetched_at": "2026-10-06T23:41:30+00:00"
    },
    {
      "facility": "Advanced Photon Source",
      "call_type": "General User Proposal Call",
      "title": "General User Proposal Call",
      "status": "open",
      "deadline_text": "October 21, 2026, 14:00/2:00 p.m.",
      "deadline_date": "2026-10-21",
      "deadline_time": "14:00",
      "timezone": null,
      "source_url": "https://www.aps.anl.gov/Users-Information/About-Proposals/Apply-for-Time",
      "fetched_at": "2026-11-06T00:55:08+00:00"
    },
    {
      "facility": "J-PARC MLF",
      "call_type": "Short-term Proposal",
      "title": "Short-term Proposal",
      "status": "closed",
      "deadline_text": "From October 17 - November 10, 2026 at 17:00 Japan Time (UTC+09:00)",
      "deadline_date": "2026-11-10",
      "deadline_time": "17:00",
      "timezone": "Japan Time",
      "source_url": "https://mlfinfo.jp/en/user/proposals/2027A/",
      "fetched_at": "2026-12-29T02:51:42+00:00"
    },
    {
      "facility": "PSI SINQ",
      "call_type": "SINQ - call for proposals",
      "title": "SINQ - call for proposals",
      "status": "open",
      "deadline_text": "15 January 2027",
      "deadline_date": "2027-01-15",
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://www.psi.ch/en/sinq/call-for-proposals",
      "fetched_at": "2026-12-29T02:51:43+00:00"
    },
    {
      "facility": "NSLS-II",
      "call_type": "Next deadline for proposals and beam time requests",
      "title": "Next deadline for proposals and beam time requests",
      "status": "open",
      "deadline_text": "January 31, 2027 at 11:59 p.m.",
      "deadline_date": "2027-01-31",
      "deadline_time": "11:59",
      "timezone": null,
      "source_url": "https://www.bnl.gov/nsls2/",
      "fetched_at": "2026-12-29T02:51:44+00:00"
    },
    {
      "facility": "CHESS",
      "call_type": "Proposal Deadline",
      "title": "2027 Spring Run (2027_2) Proposal Deadline",
      "status": "open",
      "deadline_text": "February 17, 2027",
      "deadline_date": "2027-02-17",
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://www.chess.cornell.edu/users/chess-deadlines",
      "fetched_at": "2026-12-29T02:51:48+00:00"
    },
    {
      "facility": "ISIS Neutron and Muon Source",
      "call_type": "Direct Access",
      "title": "Direct Access",
      "status": "open",
      "deadline_text": "17:00 BST Wednesday 14 April 2027",
      "deadline_date": "2027-04-14",
      "deadline_time": "17:00",
      "timezone": "BST",
      "source_url": "https://isis.stfc.ac.uk/using-isis/academics/how-to-apply/direct-access/",
      "fetched_at": "2026-12-29T02:51:48+00:00"
    },
    {
      "facility": "SPring-8",
      "call_type": "BLs with biannual calls",
      "title": "BLs with biannual calls: no open call found",
      "status": "closed",
      "deadline_text": null,
      "deadline_date": null,
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://user.spring8.or.jp/?p=26156&lang=en",
      "fetched_at": "2026-12-27T23:37:07+00:00"
    },
    {
      "facility": "SPring-8",
      "call_type": "BLs with sixannual calls",
      "title": "BLs with sixannual calls: no open call found",
      "status": "closed",
      "deadline_text": null,
      "deadline_date": null,
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://user.spring8.or.jp/?p=26156&lang=en",
      "fetched_at": "2026-12-27T23:37:07+00:00"
    },
    {
      "facility": "DESY Photon Science",
      "call_type": "Regular Proposals",
      "title": "Regular Proposals: no open call found",
      "status": "closed",
      "deadline_text": "At present, regular proposal submission is closed .",
      "deadline_date": null,
      "deadline_time": null,
      "timezone": null,
      "source_url": "https://photon-science.desy.de/users_area/calls__deadlines/index_eng.html",
      "fetched_at": "2026-12-29T02:51:45+00:00"
    }
  ]
};
