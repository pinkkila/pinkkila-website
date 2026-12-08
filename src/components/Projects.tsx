// import React from "react";
import Project from "@/components/Project.tsx";
import { TextEffect } from "@/components/ui/text-effect.tsx";
import { AnimatedGroup } from "@/components/ui/animated-group.tsx";
import pinkkstore from "@/assets/pinkkstore-front-page.png";
import pinkkstoreCategories from "@/assets/pinkkstore-categories.png";
import pinkkstoreCart from "@/assets/pinkkstore-cart.png";
import restDashboard from "@/assets/rest-dashboard.png";
import restDashboardDay from "@/assets/rest-dashboard-day.png";
import awsDiagram from "@/assets/aws-diagram.png";
import palvelintenHallinta from "@/assets/palvelinten-hallinta.png";
import tuntkeutumisTestaus from "@/assets/tunkeutumis-testaus.png";
import verkkoonTunkeutuminen from "@/assets/verkkoon-tunkeutuminen.png";
import reactNative from "@/assets/react-native.png";
import bffPattern from "@/assets/bff-pattern.png";
import roomReservationApi from "@/assets/room-reservation-api.png";
import shiftCoverDayBoard from "@/assets/shift-cover-day-board.png";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
} as const;

export default function Projects() {
  return (
    <main className="pt-30 sm:px-10">
      <TextEffect
        preset="fade-in-blur"
        speedSegment={0.3}
        as="h1"
        className="mx-auto mt-8 max-w-4xl text-balance text-center text-5xl max-md:font-semibold md:text-7xl lg:mt-16 xl:text-[5.25rem]"
      >
        Projects
      </TextEffect>

      <AnimatedGroup
        variants={{
          container: {
            visible: {
              transition: {
                staggerChildren: 0.05,
                delayChildren: 0.75,
              },
            },
          },
          ...transitionVariants,
        }}
        className=""
      >
        <Project
          title="Webstore Platform Project"
          description={
            <>
              <p className="text-foreground/88">
                The project consists of a customer-facing webstore and a CRM
                application*, both developed as independent applications within
                a single monorepo. Both applications follow a Backend for
                Frontend (BFF) pattern implemented with Spring Boot, and each
                includes its own frontend, BFF, authorization server, resource
                server, and reverse proxy. Authentication and authorization are
                handled via OAuth2 and OpenID Connect through dedicated
                authorization servers, while protected REST APIs are exposed by
                resource servers backed by PostgreSQL.
              </p>
              <p className="text-foreground/88">
                The frontend (store) is implemented with Next.js and styled
                using Tailwind CSS and shadcn/ui. Data fetching is handled
                through a mix of server components and TanStack Query for
                caching, prefetching, and loading/error handling. The BFF
                manages user sessions and OAuth tokens, ensuring the browser
                never handles tokens directly. A reverse proxy service unifies
                the frontend and BFF under one origin, avoids CORS issues, and
                enables secure cookie handling.
              </p>
              <p className="text-muted-foreground/80 text-sm font-light -mt-2">
                *CRM is in progress and contains only initial code.
              </p>
            </>
          }
          stack={[
            "Java",
            "Spring Boot",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "shadcn/ui",
            "TanStack Query",
            "OAuth2",
            "OpenID Connect",
            "BFF",
            "Authorization Server",
            "Resource Server",
            "REST API",
            "PostgreSQL",
            "RabbitMQ",
          ]}
          carouselImages={[
            {
              src: pinkkstore,
              alt: "PinkkStore frontpage image",
            },
            {
              src: pinkkstoreCategories,
              alt: "PinkkStore categories image",
            },
            {
              src: pinkkstoreCart,
              alt: "PinkkStore cart image",
            },
          ]}
          githubLink="https://github.com/pinkkila/pinkkstore"
        />

        <Project
          title="Backend for Frontend (BFF)"
          description={
            <>
              <p className="text-foreground/88">
                A full-stack implementation of the Backend for Frontend (BFF)
                pattern, built to follow RFC 10017, the IETF's Best Current
                Practice for OAuth 2.0 in browser-based apps. A Spring Boot BFF
                acts as a confidential OAuth client for a React single-page app.
                Users sign in with OAuth 2.0 and OpenID Connect, but the access
                and refresh tokens stay on the BFF and never reach the browser. The BFF refreshes
                the access token when it expires and relays it to the API, while
                the browser only holds an HttpOnly session cookie. Instead of
                relying on a third-party identity provider, the project
                implements the whole OAuth setup as three separate Spring Boot
                services: the authorization server, the BFF and the resource
                server.
              </p>
              <p className="text-foreground/88">
                Login uses PKCE, state and nonce, and logout ends both the BFF session
                and the authorization server's login session. Requests are
                protected with CSRF tokens and restrictive CORS, and the API
                validates each JWT's issuer, audience and scopes. Project implements
                tests with JUnit, MockMvc, Testcontainers and WireMock.
                The README explains the design decisions and checks the implementation
                against requirement in the RFC, including the ones the
                local setup doesn't meet.
              </p>
            </>
          }
          stack={[
            "Java",
            "Spring Boot",
            "Spring Security",
            "Spring Cloud Gateway",
            "Spring Authorization Server",
            "TypeScript",
            "React",
            "TanStack Query",
            "OAuth2",
            "OpenID Connect",
            "BFF",
            "REST API",
            "PostgreSQL",
            "Testing",
            "JUnit",
            "Testcontainers",
            "WireMock",
            "Docker",
          ]}
          carouselImages={[
            {
              src: bffPattern,
              alt: "BFF pattern login flow image",
            },
          ]}
          githubLink="https://github.com/pinkkila/bff-pattern"
        />

        <Project
          title="Shift Cover"
          description={
            <>
              <p className="text-foreground/88">
                A demo application that helps a cleaning company's supervisor
                rearrange the day when a cleaner is absent. Reporting an absence
                opens the cleaner's visits, and for each open visit the app
                lists the possible substitutes in order of suitability, with the
                reasons shown, and tells why the other cleaners can't take it.
                If nobody can, it suggests the next suitable times. After a
                visit is reassigned, moved or cancelled, the app drafts a
                message for the customer. The project was built as an
                assignment, and all of its data is fictional.
              </p>
              <p className="text-foreground/88">
                The backend is built with Spring Boot, Spring Data JDBC and
                PostgreSQL. The scheduling rules are pure functions, and the
                substitute suggestions and the checks on save use the same ones.
                PostgreSQL exclusion constraints and optimistic locking prevent
                double bookings and changes made from an outdated view, and
                every change is written to the change log in the same
                transaction. Errors are returned in the RFC 9457 Problem Details
                format.
              </p>
              <p className="text-foreground/88">
                The frontend is built with React, Tailwind CSS, shadcn/ui and
                TanStack Query, and it also works on a phone. API responses and
                forms are validated with Zod. The project is tested with JUnit
                and Testcontainers on the backend, and with Vitest and
                Playwright on the frontend. GitHub Actions runs the tests on
                every push and publishes a Docker image from the main branch.
              </p>
              <p className="text-foreground/88">
                The demo was built with agentic coding, using Claude Code and
                JetBrains Air. It is deployed at{" "}
                <a
                  target="_blank"
                  href="https://shift-cover.pinkkila.com"
                  rel="noopener noreferrer"
                  className="text-foreground font-medium hover:underline hover:text-accent-foreground"
                >
                  shift-cover.pinkkila.com
                </a>
                . The user interface is in Finnish.
              </p>
            </>
          }
          stack={[
            "Java",
            "Spring Boot",
            "Spring Data JDBC",
            "TypeScript",
            "React",
            "Vite",
            "Tailwind CSS",
            "shadcn/ui",
            "TanStack Query",
            "Zod",
            "REST API",
            "RFC 9457",
            "PostgreSQL",
            "Flyway",
            "Testing",
            "JUnit",
            "Testcontainers",
            "Vitest",
            "Playwright",
            "Docker",
            "GitHub Actions",
            "CI/CD",
            "AWS",
          ]}
          carouselImages={[
            { src: shiftCoverDayBoard, alt: "Shift Cover day board image" },
          ]}
          githubLink="https://github.com/pinkkila/shift-cover"
        />

        <Project
          title="REST API and Dashboard exercise"
          description={
            <>
              <p className="text-foreground/88">
                This project is a REST API and dashboard application for
                exploring electricity data. The backend is built with Spring
                Boot and provides endpoints supporting sorting, pagination, and
                filtering. It is supported by a test suite, including unit
                tests, JSON serialization tests, web and data slice tests, and
                full integration tests using Testcontainers.
              </p>
              <p className="text-foreground/88">
                The frontend is a dashboard built with React and styled with
                Tailwind CSS and shadcn/ui. Data fetching is handled with
                TanStack Query, providing caching and loading/error handling.
              </p>
              <p className="text-foreground/88">
                On the database side, I implemented a PostgreSQL view that
                aggregates hourly electricity data into daily metrics, including
                total production and consumption, average prices, and sequences
                of consecutive negative prices.{" "}
              </p>
              <p className="text-foreground/88">
                The project is currently deployed at{" "}
                <a
                  target="_blank"
                  href="https://dev.pinkkila.com"
                  rel="noopener noreferrer"
                  className="text-foreground font-medium hover:underline hover:text-accent-foreground"
                >
                  dev.pinkkila.com
                </a>
                . The app is designed for desktop use only.
              </p>
            </>
          }
          stack={[
            "Java",
            "Spring Boot",
            "TypeScript",
            "React",
            "Vite",
            "Tailwind CSS",
            "shadcn/ui",
            "TanStack Query",
            "REST API",
            "SQL",
            "PostgreSQL",
            "Testing",
            "JUnit",
            "Mockito",
            "Testcontainers",
            "Docker",
          ]}
          carouselImages={[
            { src: restDashboard, alt: "Rest API & Dashboard image" },
            { src: restDashboardDay, alt: "Rest API & Dashboard Day image" },
          ]}
          githubLink="https://github.com/pinkkila/dev-academy-spring-2025-exercise"
        />

        <Project
          title="Room Reservation API"
          description={
            <>
              <p className="text-foreground/88">
                A Spring Boot REST API for managing room reservations, built
                with Spring Data JDBC and PostgreSQL. The API supports creating,
                listing and deleting reservations, with filtering by room,
                pagination and sorting. It rejects reservations in the past,
                reservations that end before they start, and overlapping
                reservations for the same room.
              </p>
              <p className="text-foreground/88">
                The project emphasizes comprehensive testing with JUnit and
                Testcontainers, input validation, logging, and exception
                handling that returns errors in the RFC 9457 Problem Details
                format.
              </p>
              <p className="text-foreground/88">
                Using AI tools and documenting how they were used was part of
                the assignment. The project was developed with JetBrains Junie
                and AI Assistant, and the README describes their use.
              </p>
            </>
          }
          stack={[
            "Java",
            "Spring Boot",
            "Spring Data JDBC",
            "REST API",
            "RFC 9457",
            "PostgreSQL",
            "Testing",
            "JUnit",
            "Testcontainers",
            "Docker",
          ]}
          carouselImages={[
            { src: roomReservationApi, alt: "Room Reservation API image" },
          ]}
          githubLink="https://github.com/pinkkila/room-reservation-api"
        />

        <Project
          title="AWS GitHub CI/CD project"
          description={
            <>
              <p className="text-foreground/88">
                The purpose of this project was to implement a CI/CD pipeline
                and document the process. The accompanying documentation walks
                through building a CI/CD pipeline for a containerized
                application using GitHub Actions and deploying it to AWS Elastic
                Container Service (ECS) with Fargate.
              </p>
              <p className="text-foreground/88">
                The documentation includes integration with AWS RDS for database
                hosting and AWS Secrets Manager for credential management,
                including automatic secret rotation using AWS Lambda. The
                pipeline uses GitHub’s OpenID Connect (OIDC) provider to enable
                authentication between GitHub Actions and AWS.
              </p>
            </>
          }
          stack={[
            "AWS",
            "GitHub Actions",
            "CI/CD",
            "Docker",
            "OpenID Connect",
            "Spring Boot",
            "PostgreSQL",
          ]}
          carouselImages={[{ src: awsDiagram, alt: "AWS Diagram Image" }]}
          githubLink="https://github.com/pinkkila/stories"
        />

        <Project
          title="Palvelinten Hallinta - Homework Reports"
          description={
            <>
              <p className="text-foreground/88">
                Homework reports for Palvelinten Hallinta (Configuration
                Management Systems) course taught by Tero Karvinen.
              </p>
              <p className="text-foreground/88">
                The course focused on Infrastructure as Code (IaC) and
                automation for Linux system administration. The work
                demonstrates configuring Linux servers and services using Salt,
                as well as building reproducible environments with Vagrant.
              </p>
              <p className="text-foreground/88">
                The coursework emphasizes key configuration management
                principles such as idempotency and single source of truth, while
                strengthening practical skills in Linux system administration
                and troubleshooting.
              </p>
            </>
          }
          stack={["Linux", "Salt", "Vagrant", "IaC"]}
          carouselImages={[
            {
              src: palvelintenHallinta,
              alt: "Palvelinten Hallinta Image",
            },
          ]}
          githubLink="https://github.com/pinkkila/palvelinten-hallinta"
        />

        <Project
          title="Tunkeutumistestaus - Homework Reports"
          description={
            <>
              <p className="text-foreground/88">
                Homework reports for the Tunkeutumistestaus (Penetration
                Testing) course taught by Tero Karvinen.
              </p>
              <p className="text-foreground/88">
                The course included vulnerability scanning and network/service
                enumeration, as well as testing for common web application
                vulnerabilities such as XSS, SQL injection, path traversal,
                IDOR, SSRF, and SSTI. Exercises also covered proxy-based
                testing, traffic analysis, automated fuzzing, password and hash
                cracking, and custom exploit development.
              </p>
              <p className="text-foreground/88">
                Tools and frameworks used include nmap, masscan, ffuf, OWASP
                ZAP, mitmproxy, msfvenom, Metasploit, Hashcat, John the Ripper,
                and pencode. The reports demonstrate practical skills in
                identifying and exploiting security issues in a controlled
                environment.
              </p>
            </>
          }
          stack={[
            "Kali Linux",
            "Penetration Testing",
            "nmap",
            "masscan",
            "ffuf",
            "OWASP ZAP",
            "mitmproxy",
            "msfvenom",
            "Metasploit",
            "Hashcat",
            "John the Ripper",
            "pencode",
          ]}
          carouselImages={[
            { src: tuntkeutumisTestaus, alt: "Tunkeutumistestaus Image" },
          ]}
          githubLink="https://github.com/pinkkila/tunkeutumistestaus"
        />

        <Project
          title="Verkkoon tunkeutuminen ja tiedustelu - Homework Reports"
          description={
            <>
              <p className="text-foreground/88">
                Homework reports for the Verkkoon tunkeutuminen ja tiedustelu
                (Network Attacks and Reconnaissance) course taught by Tero
                Karvinen and Lari Iso-Anttila.
              </p>
              <p className="text-foreground/88">
                The course covered the Internet protocol suite (TCP/IP stack),
                network traffic analysis with Wireshark, and various attack
                vectors in emulated network environments. Practical exercises
                included ICMP spoofing, MITM attacks via ARP cache poisoning,
                TCP session hijacking, and executing DDoS attacks.
              </p>
              <p className="text-foreground/88">
                The reports also explore credential harvesting using Evilginx2,
                as well as more specialized topics like radio-frequency analysis
                with Software-Defined Radio (SDR) and investigating NFC/RFID
                security vulnerabilities.
              </p>
            </>
          }
          stack={["Kali Linux", "Wireshark", "nmap", "Evilginx2", "mininet"]}
          carouselImages={[
            {
              src: verkkoonTunkeutuminen,
              alt: "Verkkoon tunkeutuminen ja tiedustelu Image",
            },
          ]}
          githubLink="https://github.com/pinkkila/verkkoon-tunkeutuminen"
        />

        <Project
          title="Vocabulary Practice App"
          description={
            <>
              <p className="text-foreground/88">
                A React Native app for practicing vocabulary in a simple,
                game-like way. Users can import word lists as CSV files and use
                their own translations or generate them using OpenAI's ChatGPT
                API.
              </p>
              <p className="text-foreground/88">
                The app is built with Expo and uses SQLite for local storage,
                Expo Router for navigation, and Expo DocumentPicker and
                FileSystem for importing and managing word lists.
              </p>
            </>
          }
          stack={[
            "TypeScript",
            "React Native",
            "CSS",
            "Expo",
            "SQLite",
            "OpenAI API",
          ]}
          carouselImages={[
            { src: reactNative, alt: "Vocabulary Practice App image" },
          ]}
          githubLink="https://github.com/pinkkila/words"
        />
      </AnimatedGroup>
    </main>
  );
}

// function Highlight({ children }: { children: React.ReactNode }) {
//   return <span className="text-foreground font-medium">{children}</span>;
// }
