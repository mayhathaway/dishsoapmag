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
            <h3 className={indexStyles.postauthor}>Beste Yılmaz</h3>
            <h1 className={indexStyles.posttitle}>Brian</h1>
          <p className={indexStyles.posttext}>        
Brian holds the net together. He is raw, he is a swamp with the mud pooling in the middle. A frog hops around Brian and asks for forgiveness. Brian forgets some of his words, sometimes. He ties a bow around his tongue and hopes for the best. His perfume is what his mother picked out for him for his graduation. He didn’t care much for perfumes until his graduation. After that, he saw how scents, too, were like people hanging around the neck like an accessory. Brian knows how easy it is to snap a dry pine needle. He knows most necks tend to be thin, too. Brian sits down on soft armchairs and lifts his hips up to drag down a bit more. He closes his eyes and tilts his head back thinking about his own mouth under flashing lights, his mouth being the flashing lights. He has never taken hallucinogens before, but he believes his mind lets him go there without outer substances. Once, in a fever dream, he saw his reflection in a pile of clothes and realized life doesn’t change much past the third grade. He was in the third grade back then. Brian holds the net together. If someone were to eat him in a well coursed meal, he would taste chickeny in a complex, French way. Brian tells his friends how much he loves them but in the mirror sees his chest split open from lying. Brian is a deranged thief, a kleptomaniac, but not yet in practice. He is a sour smelling glue between fingers. Ask yourself why the weather is always cloudy in Brian’s memories, the ones you spectate, you pathological stalker. Ask yourself why he is always in a suit. Is it because I mentioned the graduation? You went lazy and stuck with the outfit. Ask yourself why his mother is always in the scene, bringing a basket of clean laundry in his room while he’s on the computer. Is it because of the graduation again? Ask yourself why he has no best friend, why he always keeps his nails too short and owns one single pencil. Is it because of the graduation again? Brian graduated only once in his life and he smelt good doing it. Brian liked the color green and publicly liked frogs because it was the relatable option out of other cold-blooded amphibians. The day he forgave the frog, he found out his back was covered in fungus. Brian held his own hand and wished this meant he would have mycelium growing on him. By this point, you know that he yearns for more unspeakable connections, doesn’t talk at all when he’s not with his friends, and that he will probably teach himself how to imitate birdcalls in the upcoming few years. Brian holds the net together. Occasionally, he falls on it. Brian holds the net together. Occasionally, it breaks anyway.

            </p>
          </div>
          </div>
          <div className={layoutStyles.content}>
          <div className={indexStyles.missiontwo}>
            <p>
Born in 2004, Beste Yılmaz is a writer from Istanbul. She is currently a student at Boğaziçi University where she is president of the literature club in which she previously moderated the creative writing branch. She was nominated for Best Small Fictions 2027, and her work appears or is forthcoming in ANMLY, SoFloPoJo, The Ana, Third Coast, Flyway Journal, Molecule, and elsewhere.   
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