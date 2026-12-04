import "./ProjectDetail.css";

// EasyPix case study / blog page documenting the 35mm film camera advertisement project
function EasyPix() {
  // Base path from Vite ("./" or "/New-Portfolio/") so assets resolve properly on GitHub Pages
  const base = import.meta.env.BASE_URL;

  // Top row of 4 analogue photographs rendered in the Section 07 gallery
  // Relative paths ("./images/...") ensure images resolve cleanly on GitHub Pages
  const galleryRowOne = [
    { src: "./images/image 7.png", alt: "Analogue photograph 1 by EasyPix" },
    { src: "./images/image 8.png", alt: "Analogue photograph 2 by EasyPix" },
    { src: "./images/image 9.png", alt: "Analogue photograph 3 by EasyPix" },
    { src: "./images/image 10.png", alt: "Analogue photograph 4 by EasyPix" },
  ];

  // Bottom row of 3 analogue photographs rendered in the Section 07 gallery
  const galleryRowTwo = [
    { src: "./images/image 11.png", alt: "Analogue photograph 5 by EasyPix" },
    { src: "./images/image 12.png", alt: "Analogue photograph 6 by EasyPix" },
    { src: "./images/image 13.png", alt: "Analogue photograph 7 by EasyPix" },
  ];

  return (
    <main className="project-page">
      {/* Main blog/project headline */}
      <h1 className="project-title">
        Blog: Click Into the Moment – My Experience Creating an Advertisement
      </h1>

      {/* Featured hero product image of the EasyPix 35mm camera */}
      <div className="project-hero-media">
        <img src="./images/camera.png" alt="EasyPix 35mm film camera" />
      </div>

      {/* Section 01: Project overview, narrative premise, and initial expectations */}
      <section className="project-section">
        <h2 className="project-heading">1.Introduction</h2>
        <p className="project-text">
          For this project, my team and I created a short promotional
          advertisement for the Easypix 35mm film camera, titled Click Into the
          Moment.
        </p>
        <p className="project-text">
          Our aim was to promote the camera through storytelling, focusing on
          friendship, nostalgia and the importance of capturing memories. The
          advertisement follows Lea, a student preparing to leave Limerick after
          spending a year studying abroad. While packing her belongings, she
          discovers her camera, which reminds her of the experiences and
          memories she shared with her friends.
        </p>
        <p className="project-text">
          My initial reaction to when this project was given made me very
          excited as I really enjoy films, music and creating an advertisement
          was a great way to be able to experience some of the elements of it, as
          it was also a great opportunity to garner an audience using an
          advertisement about a product and how we can make it memorable to that
          specific audience.
        </p>
        <p className="project-text">
          The production process in the beginning I felt like we would need more
          than one camera person so we could get different shots as well as a
          videographer where we would pass the roles as we wanted to include
          everyone in this advertisement due to me and the others playing the
          part of being lea friends in the advertisement. So, the roles being
          quite flexible I thought it would require everyone to act, take a
          camera shot and do the recording.
        </p>
      </section>

      {/* Section 02: Ideation, Limerick filming locations, and creative direction */}
      <section className="project-section">
        <h2 className="project-heading">2. Developing the Concept and Story</h2>
        <p className="project-text">
          Our group initially explored several different ideas for the
          advertisement. These included a granddaughter looking through old
          photographs with her grandmother and a fun photography trip.
        </p>
        <p className="project-text">
          Eventually, we settled on Lea&apos;s story because we felt it
          connected friendship, photography and nostalgia in a relatable way. We
          wanted to create something that audiences could emotionally connect
          with instead of simply listing the camera&apos;s features.
        </p>
        <p className="project-text">
          We also chose recognisable locations around Limerick, including the
          Treaty Stone, J.J Bowles, King John&apos;s, Treaty City Brewery, St
          Mary&apos;s Cathedral and the Milk Market, to make the story feel
          more personal.
        </p>
        <p className="project-text">
          My involvement during the brainstorming was actually to suggest a
          completely different product which would have a similar vibe to that
          of the easypix camera which was a bicycle where it would hit home the
          similar feeling of a good feel advertisement at the same time being
          more promoting adventurous, outgoing feel and day to day live using
          pov shot when riding the cycle but when this idea wasn&apos;t
          particularly favoured.
        </p>
        <p className="project-text">
          So, moving forward when the group reached the conclusion of doing the
          easypix camera as the product for the advertisement, we were discussing
          what I already briefed upon in the introduction that we should make
          the theme around memories the analogue camera being passed amongst
          friends as we try to hit home the feeling of nostalgia, beautiful
          memories and friendship.
        </p>
        <p className="project-text">
          I suggested to take photos in a way where it we would not try to pose
          in a cool way just enjoying and being natural without trying to look a
          specific way in the photos making it feel authentic and real time
          photos.
        </p>
        <p className="project-text">
          Also, we were all dropping different names for the advertisement I
          remember having some influence before we landed on the final name.
        </p>
        <p className="project-text">
          My thoughts when the concept was completely formed was it was a
          fantastic way to approach a advertisement of an analogue camera as
          these are photos taken one time and then the roll is processed the
          photos don&apos;t need to look perfect, they just need to look capture
          real time moment.
        </p>
        <p className="project-text">
          There were no particular disagreements I pretty much summed up what we
          thought the longest discussion was near the end of what should be the
          name of the advertisement.
        </p>
      </section>

      {/* Section 03: Individual contributions — storyboarding, panel cropping, camera work, and acting */}
      <section className="project-section">
        <h2 className="project-heading">3. My Role and Contribution</h2>

        {/* Two-column layout comparing both pages of the hand-drawn storyboard */}
        <div className="project-two-col">
          <figure className="project-figure">
            <img src="./images/first page.png" alt="Storyboard First Page" />
            <figcaption className="project-caption">First Page</figcaption>
          </figure>
          <figure className="project-figure">
            <img src="./images/second page.png" alt="Storyboard Second Page" />
            <figcaption className="project-caption">Second Page</figcaption>
          </figure>
        </div>

        <p className="project-text">
          During the project, I was responsible for the storyboard and had some
          influence on the script. When we were all discussing the rough draft
          for the script which eventually led to the final script the role for
          the storyboard was both given and I personally opted for it as I
          thought this would be perfect for me as I am quite experienced in the
          sketching so I followed the script and created scene by scene panels
          for the storyboard as you can see in my art file.
        </p>

        {/* Full-width screenshot showing the panel-cropping workflow */}
        <figure className="project-figure project-figure--wide">
          <img src="./images/image editor.png" alt="Image Editor screenshot" />
          <figcaption className="project-caption">Image Editor</figcaption>
        </figure>

        <p className="project-text">
          I also split the panels using the website called{" "}
          {/* External link opens safely in a new tab with noopener noreferrer */}
          <a
            className="project-inline-link"
            href="https://imageresizer.com/crop-image/editor"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://imageresizer.com/crop-image/editor
          </a>{" "}
          this website helped in splitting the panels into different images so
          later on I could write the context of each panel below it without
          worrying about the space between the panels drawn on the pages.
        </p>
        <p className="project-text">
          I was able to operate both the camera that being easypix and recording
          form the phone camera which was used with the tripod. I in particular
          remember recording multiple shots from my view when the camera
          attached to the tripod was in my hand in the advertisement when we
          went to Treaty Brewery from reaching to the gate then walking
          upstairs and taking shots in boojum from easypix. As well a some
          recording some scenes of walking.
        </p>
        <p className="project-text">
          When we were acting scenes, I was one of the co-actors who followed
          and also influence some ideas but it majorly done by the director of
          the advertisement. I was able to give my contribution by acting in
          different scenes as well as posing for the analogue photos. One of the
          key times was when we were clinking glasses in treaty brewery also
          passing the camera in that scene.
        </p>
        <p className="project-text">
          My other contributions were being able to suggest some level of
          direction or angle at which they should be taken or how we should go
          about it.
        </p>
      </section>

      {/* Section 04: On-location filming setup, shot types, and behind-the-scenes photos */}
      <section className="project-section">
        <h2 className="project-heading">4. The Filming Experience</h2>
        <p className="project-text">
          We filmed both in Lea&apos;s bedroom and at different locations around
          Limerick city. We used an iPhone 17 and a tripod to capture the
          footage in landscape orientation.
        </p>
        <p className="project-text">
          The bedroom was chosen because its large window provided natural
          lighting, while the neutral colours and relatively bare walls suited
          the idea of someone preparing to move away.
        </p>
        <p className="project-text">
          Throughout the advertisement, we used a combination of wide shots,
          medium shots and close-ups. This allowed us to show the locations,
          the interactions between the friends and the Easypix camera itself.
        </p>
        <p className="project-text">
          Filming with my teammates was particularly fun experience as we were
          able to discuss different shots and angles for the advertisement video.
          The most enjoyable shot for me was the St Mary&apos;s Cathedral When
          we did the walk away as we were enjoying and making jokes where lea
          looked back at her friends smiling at them I and the rest of us were
          so happy with that particular shot because it looked so natural and we
          were happy that it conveyed the emotion we wanted.
        </p>

        {/* Two-column behind-the-scenes photo pair with a shared left-aligned caption below */}
        <div className="project-two-col">
          <figure className="project-figure">
            <img
              src="./images/behind the scene 1.png"
              alt="Behind the scenes 1"
            />
          </figure>
          <figure className="project-figure">
            <img
              src="./images/behind the scene 2.png"
              alt="Behind the scenes 2"
            />
          </figure>
        </div>
        <p className="project-caption project-caption--left">Behind the scenes</p>
      </section>

      {/* Section 05: Production obstacles (overcast weather and expired 35mm film) */}
      <section className="project-section">
        <h2 className="project-heading">5. Challenges We Faced</h2>
        <p className="project-text">
          One of the challenges we encountered was the weather. Although the day
          started sunny, it gradually became overcast, which was not ideal for
          taking photographs using film.
        </p>
        <p className="project-text">
          Another challenge was that we were using expired 35mm film, meaning we
          were uncertain about the final results. After taking the film to a
          photography shop for development, we were pleased with how the
          photographs turned out.
        </p>
        <p className="project-text">
          I wasn&apos;t particularly worried because we were able to get some of
          the shots in a bright environment however when the day became gradually
          overcast the only solution all of us had was to keep the momentum and
          not lose speed as long as we are being careful with everything else.
        </p>
        <p className="project-text">
          Alongside I was satisfied with the final shots as we went over them if
          it didn&apos;t look good and reshot them from different angle or had
          different ideas as to how we should enter the frame and how we should
          pass the camera, I and the other teammates all helped in this when we
          were doing the video recording.
        </p>
      </section>

      {/* Section 06: Key takeaways on teamwork, adaptability, and visual storytelling */}
      <section className="project-section">
        <h2 className="project-heading">6. What I Learned From the Experience</h2>
        <p className="project-text">
          This was a wonderful experience as we were able to gather different
          ideas and perspectives in filming. As well as discussion of the
          product and how we can maximize what makes it special or interesting
          where a viewer gets invested and buys it. Developing ideas for the
          locations and creative thinking during the scripting process where
          everyone input was valuable which led to the final script.
        </p>
        <p className="project-text">
          Camera work and cinematography which was also a team contribution
          wouldn&apos;t have been possible without everyone&apos;s contribution.
          The visual storytelling aspect was helped by the director of the team
          and influenced by the co actors in the advertisement. We didn&apos;t
          get our desired day time visual for all of the videos but we were able
          to adjust and were quick on our feet to not make it a worse situation
          and had great coordination in everything we did from different
          recording videos from different members to different shots by easypix
          by different team members.
        </p>
      </section>

      {/* Section 07: Final analogue photo gallery (4-column + 3-column rows) and reflection */}
      <section className="project-section">
        <h2 className="project-heading">7. Conclusion</h2>

        {/* Top row: 4-column photo grid mapped from `galleryRowOne` */}
        <div className="project-gallery-4">
          {galleryRowOne.map((photo) => (
            <div className="project-gallery-item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} />
            </div>
          ))}
        </div>

        {/* Bottom row: 3-column photo grid mapped from `galleryRowTwo` */}
        <div className="project-gallery-3">
          {galleryRowTwo.map((photo) => (
            <div className="project-gallery-item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} />
            </div>
          ))}
        </div>

        <p className="project-gallery-label">Analogue Photographs by EasyPix</p>

        <p className="project-text">
          Overall, creating Click Into the Moment was an opportunity to
          experience the different stages involved in producing an advertisement,
          from the initial concept to the final edit.
        </p>
        <p className="project-text">
          I particularly enjoyed the storytelling that we did in our script and
          the thematics of it being good memories, shared experiences and
          friendship. The experience taught me how to engage in a creative
          project and how to make progression along the way with other creative
          individuals this time being my teammates
        </p>
        <p className="project-text">
          If I were to work on a similar project again, I would love to have a
          team like this one, where everyone was willing to share
          responsibilities and took on different roles at the same time helping
          in the recording and camera work process.
        </p>
        <p className="project-text">
          My honest opinion altogether is that this was a very creative
          experience where I was able to gain practical experience in different
          aspects of filmmaking, particularly cinematography whether it&apos;s the
          script building, storyboard, the camera work, videography and video
          editing I was able to learn a lot and would be happy to participate in
          something similar in the future.
        </p>

        {/* Final advertisement video section */}
        <p className="project-watch-highlight">Here is the advertisement</p>
        <div className="project-video-box">
          <video controls playsInline preload="metadata">
            <source
              src={encodeURI(`${base}videos/EasyPixAdv_compressed.mp4`)}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>
    </main>
  );
}

// Export EasyPix component so it can be rendered in the application router
export default EasyPix;