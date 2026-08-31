---
title: "Dataset Card: Real-Price Registration and Youth Housing"
type: dataset
status: data-enriched
author: housing data review
updated: 2026-06-13
tags: open data, real-price registration, rent statistics, housing policy
topics: Housing and security, Policy audit
visions: Housing stability, Generational justice
variables: market_transparency, data_quality, housing_cost_burden, rental_stability, budget_targeting
source: https://data.gov.tw/dataset/139700
related: 010-policy-rental-data-transparency
---

## Official Data Added

Taiwan's government open-data portal describes the real-price registration sales dataset as transaction data for real estate sales, including location, area and total price. The dataset is marked as updated every ten days, and its metadata was updated on 2026-05-18 at 14:52.

Fields that can be used directly:

| Field | Meaning | Use for youth housing analysis |
| --- | --- | --- |
| district | District or township | Connect price signals to youth income, commuting, rent support or social-housing data at the same geographic scale. |
| rps01 | Transaction target | Distinguish land, housing and parking-space transaction types. |
| rps03_area | Transferred land area in square meters | Compare transaction scale and price differences across areas. |
| rps07_yyymmddroc | Transaction date | Build time-series analysis instead of relying on one period. |
| rps11 | Building type | Compare apartments, elevator buildings and residential towers. |
| rps15_area | Transferred building area in square meters | Read space affordability together with total and unit price. |
| rps21_amountsunitdollars | Total price in NT dollars | Observe ownership-market price signals. |
| rps22_amountsunitdollars | Unit price per square meter in NT dollars | Build comparable district-level price indicators. |

## Direct Interpretation for the Wall

This dataset improves market transparency and data quality, but it cannot by itself determine youth rental affordability. Sales data mostly reflects the ownership market. Youth policy still needs rental data, rent-subsidy contract records, youth income, deposits, commuting time, moving costs and housing quality.

This update could not locate a directly verifiable official MOI page for the previous figures on 2025 second-half rent statistics, 717,000 contracts and the NT$8,500 median rent. Those figures are therefore no longer treated as core evidence. They can be restored only after an official rental dataset is identified through MOI or Twinkle Hub.

## Preliminary Statistics From New Taipei Sales Data

For this update, the CSV linked from the government open-data portal was used to produce preliminary statistics for New Taipei City sales transactions. This is a local ownership-market price signal, not a conclusion about national youth rental affordability.

| Statistic | Preliminary result | Interpretation |
| --- | ---: | --- |
| Records | 47,110 | A starting point for district and building-type market patterns in New Taipei City. |
| Districts covered | 29 | Can be connected to youth commuting zones, rent support, social housing and employment geography. |
| Median total transaction price | NT$13.68 million | The ownership-market threshold is high; it does not represent rent directly, but it can affect rent expectations and family purchase-support pressure. |
| Median unit price | NT$138,155.5 per square meter | Useful for district comparison; further work should translate it into ping-based prices or monthly affordability pressure. |
| Median transferred building area | 111.02 square meters | Helps test whether price differences come from size, location or property type. |
| Residential transactions | 41,080 records; residential median unit price NT$140,792 per square meter; residential median total price NT$14.5 million | Young people entering the ownership market face a residential threshold higher than the full sales dataset median. |

Among residential districts with at least 50 records, higher median unit prices include Yonghe at NT$182,634 per square meter, Banqiao at NT$173,916, Sanchong at NT$171,528 and Zhonghe at NT$162,527. Lower median unit prices include Wanli at NT$31,799, Ruifang at NT$35,294, Sanzhi at NT$43,152 and Jinshan at NT$47,115. This spread shows that affordability is not only about price; it also interacts with commute time, job geography, public transport and family support.

The limits must stay visible: the data covers New Taipei City sales transactions, includes different transaction types and covers different transaction dates. It cannot represent all of Taiwan or infer rental burden for young renters by itself. The next step is to connect rental real-price data, rent-subsidy contract records, income for ages 18-35 and commuting data.

## Variables for the Wall

- Rental-market transparency: whether real-price, rental, rent-subsidy and local rental information can be queried, compared and qualified.
- Data quality: whether fields identify district, property type, area, transaction date and data gaps.
- Housing cost burden: how market price signals intersect with youth income, post-subsidy rent, deposits and commuting cost.
- Rental stability: whether price transparency helps young people estimate moving and lease-renewal risks.

## Remaining Official Data Gaps

Sales data cannot stand in for rental affordability. The wall still needs official rental data, 18-35 youth income, commuting time, rental type, rent burden before and after subsidy, non-applicant data and shared-housing data before market prices can be translated into youth life-risk analysis.
