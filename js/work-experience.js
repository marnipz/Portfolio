document.addEventListener("DOMContentLoaded", function () {
    const experiences = {
        analyst: {
            title: "Virtual Assistant – Data Analyst",
            company: "Confidential Client | Remote",
            period: "October 2025 – Present",
            details: [
                "Develop, maintain, and optimize SQL queries and stored procedures to support reporting and data analysis requirements.",
                "Create and maintain SSRS reports to deliver accurate and timely reporting outputs.",
                "Design and implement SSIS ETL pipelines to automate manual reporting processes, recurring jobs, and data workflows.",
                "Analyze, transform, and validate data to improve accuracy, consistency, and reliability across reporting outputs.",
                "Use Cursor AI for AI-assisted coding, troubleshooting, and improving development workflow efficiency.",
                "Work remotely with stakeholders to clarify requirements, resolve reporting issues, and deliver data solutions."
            ]
        },
        g128: {
            title: "SQL / ETL Developer",
            company: "G128, LLC | Chicago, Illinois – Remote",
            period: "September 2023 – Present",
            details: [
                "Perform ETL data migration by extracting data from multiple sources, including Shopify, Amazon, Etsy, Walmart, TikTok, OTC, Kohl’s, and Faire.",
                "Transform, cleanse, validate, and load source data into designed formats and target destinations.",
                "Develop SQL scripts and data transformation logic to support integration and migration requirements.",
                "Create Power BI dashboards for sales and marketing analysis, performance monitoring, and business insights.",
                "Investigate data inconsistencies and troubleshoot migration and integration issues."
            ]
        },
        takecare: {
            title: "Database Administrator, Web & Reports Developer",
            company: "TakeCare Asia Philippines / TakeCare Insurance Company, Inc. | Hybrid",
            period: "September 2018 – Present",
            details: [
                "Administer and maintain Microsoft SQL Server databases, including database access, user accounts, security, availability, and performance.",
                "Develop and maintain SSIS ETL packages for data warehouse processes, data integration, and reporting automation.",
                "Develop, maintain, and optimize SQL queries, stored procedures, views, and functions supporting healthcare operations and reporting.",
                "Design and deliver SSRS and Crystal Reports, including ad hoc and operational reports for business users.",
                "Analyze healthcare insurance data, including claims, eligibility, enrollment, and authorization information, to support reporting and operational needs.",
                "Develop and support ASP.NET Core / MVC web applications using Entity Framework for member and provider-facing portals.",
                "Monitor database backups and recovery processes and support data integrity and availability."
            ]
        },
        alaska: {
            title: "SQL / Reporting Specialist",
            company: "Key Solutions Management of Alaska | Remote",
            period: "February 2023 – September 2023",
            details: [
                "Designed and implemented SSRS reports based on business reporting requirements.",
                "Optimized Excel reports and VBA-based reporting processes to improve efficiency."
            ]
        },
        ctsi: {
            title: "Software Engineer III",
            company: "CTSI Logistics, Inc. | Manila, Philippines",
            period: "August 2011 – August 2018",
            details: [
                "Developed and maintained SQL Server Reporting Services (SSRS 2008 R2) reports and Crystal Reports.",
                "Designed and developed SQL stored procedures, queries, views, and functions supporting HEDIS reporting.",
                "Analyzed data models, data relationships, and dependencies to improve reporting logic and database performance.",
                "Optimized SQL scripts, stored procedures, functions, and views for efficient report execution.",
                "Led a team of SSRS developers, providing technical direction and supporting timely report delivery."
            ]
        }
    };

    const modal = document.getElementById("experienceModal");
    if (!modal || typeof bootstrap === "undefined") return;

    modal.addEventListener("show.bs.modal", function (event) {
        const trigger = event.relatedTarget;
        const experience = experiences[trigger && trigger.getAttribute("data-experience")];
        if (!experience) return;

        modal.querySelector("#experienceModalTitle").textContent = experience.title;
        modal.querySelector("#experienceModalCompany").textContent = experience.company;
        modal.querySelector("#experienceModalPeriod").textContent = experience.period;

        const list = modal.querySelector("#experienceModalDetails");
        list.replaceChildren();
        experience.details.forEach(function (detail) {
            const item = document.createElement("li");
            item.textContent = detail;
            list.appendChild(item);
        });
    });
});
