import Image from 'next/image';
import { Badge } from "@/components/ui/badge";
import Heading from "@/components/Heading";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { Github, FolderGit2 } from "lucide-react";
const GithubActivitiesPage = () => {
  return (
    // GitHub activities Page
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-y-auto scrollbar-hide">
      <Badge variant="secondary" className=" gap-2 text-lg">
        <FolderGit2 className="h-4 w-4" />
        GitHub activities
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Github activities</Heading>
      </div>
      <FramerWrapper y={100} delay={0.4}>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 grid-rows-* md:grid-cols-1 sm:grid-cols-1">
          {/* Github stats */}
          <a href="https://github.com/MinhCreator">
            <img
              loading='lazy'
              alt="github stats"
              height="130px"
              src="https://github-readme-stats-fast.vercel.app/api?username=MinhCreator&show_icons=true&theme=dracula&include_all_commits=true&ring_color=03fcd3"
            />
          </a>
          {/* Github streak */}
          <a href="https://git.io/streak-stats">
            <img
              loading='lazy'
              className="right-10 bottom-10 flex"
              src="https://github-readme-streak-stats.herokuapp.com?user=MinhCreator&theme=defaults&hide_border=false&border_radius=10.5&card_width=465&card_height=180&fire=EB5454"
              alt="GitHub Streak"
            />
          </a>

          {/* profile summary */}
          <img
            loading='lazy'
            src="http://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=MinhCreator&theme=blueberry"
            alt="github-profile"
          />

          {/* activity graph */}
          <img
            loading='lazy'
            src="https://github-readme-activity-graph.vercel.app/graph?username=MinhCreator&theme=react&custom_title=Contribution%20Graph%20in%20the%20last%2031%20days&hide_border=false"
            alt="activity-graph"
          />

          {/* dashboard stats */}
          <a
            href="https://next.ossinsight.io/widgets/official/compose-user-dashboard-stats?user_id=92376650"
            target="_blank"
          >
            <source
              media="(prefers-color-scheme: dark)"
              src="https://next.ossinsight.io/widgets/official/compose-user-dashboard-stats/thumbnail.png?user_id=92376650&image_size=auto&color_scheme=dark"
              width="771px"
              
            ></source>
            <img
              loading='lazy'
              alt="Dashboard stats of @MinhCreator"
              src="https://next.ossinsight.io/widgets/official/compose-user-dashboard-stats/thumbnail.png?user_id=92376650&image_size=auto&color_scheme=light"
              width="850px"
              
            />
          </a>
          
          {/* contribution time */}
          <a
            href="https://next.ossinsight.io/widgets/official/analyze-user-contribution-time-distribution?user_id=92376650&period=all_times"
            target="_blank"
          >
            <source
              media="(prefers-color-scheme: dark)"
              src="https://next.ossinsight.io/widgets/official/analyze-user-contribution-time-distribution/thumbnail.png?user_id=92376650&period=all_times&image_size=auto&color_scheme=dark"
              width="721"
              
            />
            <img
              loading='lazy'
              alt="Contribution Time Distribution of @MinhCreator"
              src="https://next.ossinsight.io/widgets/official/analyze-user-contribution-time-distribution/thumbnail.png?user_id=92376650&period=all_times&image_size=auto&color_scheme=light"
              width="721"
              
            />
          </a>
        </div>
      </FramerWrapper>
    </div>
  );
};
export default GithubActivitiesPage;
