import React from "react"
import { Link, graphql, useStaticQuery } from "gatsby"
import cx from "classnames"

import Footer from "../components/footer"
import Head from "../components/head"
import Nav from "../components/nav"
import MobileNav from "../components/mobileNav"
import indexStyles from "./index.module.scss"
import soaphead from "../images/soaphead.png"
import layoutStyles from "../components/layout.module.scss"
import aboutStyles from "./about.module.scss"
import mar10 from "../images/mar10.jpeg"
import spt15 from "../images/spt15.jpeg"

const IndexPage = () => {
  const data = useStaticQuery(graphql`
    query {
      allContentfulBlogPost(
        sort: { fields: publishedDate, order: DESC }
        limit: 4
      ) {
        edges {
          node {
            title
            slug
            thumbnail {
              title
              resize(width: 290, height: 165) {
                src
              }
            }
          }
        }
      }
    }
  `)

  // if just putting &nbsp; doesn't work, use <span>&nbsp;</span>
  // &nbsp; => space, &ensp; => two spaces, &emsp; => four spaces (tab)///
  return (
    <div>
      <Head title="home"/>
      <MobileNav />
      <Nav />
      <div className={indexStyles.green}>
        <div className={cx(indexStyles.row, indexStyles.soapRow)}>
        <div className={cx(layoutStyles.content,indexStyles.new)}>
          <div className={indexStyles.missiontwo}>
            <h3 className={indexStyles.postauthor}>Caleb Urlacher</h3>
            <h1 className={indexStyles.posttitle}>all my friends</h1>
          <p className={indexStyles.posttext}>        
<br></br>my friends sing for the choir in michigan
<br></br>or wisconsin. they take their shirts off on
<br></br>the E LINE and tell me about jesus. they 
<br></br>are in advertisements for defibrillators and
<br></br>local printing companies. they fall off their skate-
<br></br>boards near PLATTE ST and call me beautiful.
<br></br>
<br></br>my friends dream about moving to cheyenne
<br></br>or lincoln. they love me when it’s hard to love 
<br></br>me. they sit next to me on the FF1 and visit their
<br></br>grandkids in louisville. they show up to work drunk or high 
<br></br>and threaten to stab me with boxcutters. they perform CPR
<br></br>on manikins and eat orange slices. their hands all bleed. 
<br></br>
<br></br>sometimes my friends dont believe in themselves but 
<br></br>i find it easy to. they work overtime in bakeries to save up 
<br></br>for honeymoons. they dream and dream and dream. they teach 
<br></br>me to dance in airports and wheatfields. their shoes are filled with
<br></br>red clay. they break their ankles or wrists. all my friends make out 
<br></br>in walk-in freezers and cleaning closets. their hearts are kind.

            </p>
          </div>
          </div>
          <div className={layoutStyles.content}>
          <div className={indexStyles.missiontwo}>
            <p>
Caleb Urlacher is a poet from northern Colorado. When he’s not writing, he enjoys visiting haunted hotels, going on hikes, and teaching his dog, Gracee, cool tricks. You can find his new chapbook City Poems and more at caleburl.carrd.co.
</p>
              </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default IndexPage