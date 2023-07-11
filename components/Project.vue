<template>
  <div class="project">
    <div class="project__blockFixed">
      <button class="project__buttonDropdown" @click="toogleDropdown">
        <div class="project__blockName">
          <nuxt-img
            src="/picture/svg/IconDropdown.svg"
            alt=""
            width="20"
            height="20"
            class="project__icon"
            :class="{ 'project__icon--open': projectData.isOpen }"
          /><span>{{ projectData.selectProject.name }}</span>
        </div>
        <span class="project__tag project__tag--gutter">
          {{ projectData.selectProject.tag }}</span
        >
      </button>
      <Transition name="slide-fade">
        <ul v-show="projectData.isOpen" class="project__dropdownMenu">
          <li
            v-for="option in projectData.options"
            :key="option.name"
            @click="selectProject(option)"
          >
            <div
              v-if="option.name !== projectData.selectProject.name"
              class="project__dropdownItem"
            >
              <span>{{ option.name }}</span>
              <span class="project__tag"> {{ option.tag }}</span>
            </div>
          </li>
        </ul>
      </Transition>
      <Banner
        text="Hills is a travel agency specializing in mountain getaways. Whether you are an avid hiker, an extreme sports enthusiast or simply looking for a peaceful stay in the heart of nature, Hills offers you unique and memorable experiences in the most beautiful mountain regions of the world."
      />
    </div>
    <ul class="project__pictureFlexWeb">
      <li
        v-for="item in projectData.selectProject.picture"
        :key="item.url"
        class="project__listPictureProject"
      >
        <nuxt-img
          :src="item.url"
          :alt="item.name"
          class="project__picture"
          sizes="sm:100vw lg:50vw"
          format="webp"
        />
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const projectData = reactive({
  isOpen: false,
  selectProject: {
    name: 'Hills',
    tag: '#webdesign #traniningwork',
    picture: [
      {
        url: '/picture/project/hills/hills-1.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-2.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-3.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-4.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-5.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-6.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-7.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
      {
        url: '/picture/project/hills/hills-8.jpg',
        name: '#webdesign #traniningwork #Hills',
      },
    ],
  },
  options: [
    {
      name: 'Hills',
      tag: '#webdesign #traniningwork',
      picture: [
        {
          url: '/picture/project/hills/hills-1.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-2.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-3.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-4.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-5.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-6.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-7.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
        {
          url: '/picture/project/hills/hills-8.jpg',
          name: '#webdesign #traniningwork #Hills',
        },
      ],
    },
    {
      name: 'Visual Club',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/visualClub/visualClub-1.jpg',
          name: '#branding #webdesign #VisualClub',
        },
        {
          url: '/picture/project/visualClub/visualClub-2.jpg',
          name: '#branding #webdesign #VisualClub',
        },
        {
          url: '/picture/project/visualClub/visualClub-3.jpg',
          name: '#branding #webdesign #VisualClub',
        },
        {
          url: '/picture/project/visualClub/visualClub-4.jpg',
          name: '#branding #webdesign #VisualClub',
        },
        {
          url: '/picture/project/visualClub/visualClub-5.jpg',
          name: '#branding #webdesign #VisualClub',
        },
        {
          url: '/picture/project/visualClub/visualClub-6.jpg',
          name: '#branding #webdesign #VisualClub',
        },
      ],
    },
    {
      name: 'MTV',
      tag: '#motiondesign',
      picture: [
        { url: '/picture/project/mtv/mtv-1.jpg', name: '#motiondesign #MTV' },
      ],
    },
    {
      name: 'mastenn',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/mastenn/mastenn-1.jpg',
          name: '#branding #webdesign #Mastenn',
        },
        {
          url: '/picture/project/mastenn/mastenn-2.jpg',
          name: '#branding #webdesign #Mastenn',
        },
        {
          url: '/picture/project/mastenn/mastenn-3.jpg',
          name: '#branding #webdesign #Mastenn',
        },
        {
          url: '/picture/project/mastenn/mastenn-4.jpg',
          name: '#branding #webdesign #Mastenn',
        },
        {
          url: '/picture/project/mastenn/mastenn-5.jpg',
          name: '#branding #webdesign #Mastenn',
        },
        {
          url: '/picture/project/mastenn/mastenn-6.jpg',
          name: '#branding #webdesign #Mastenn',
        },
      ],
    },
    {
      name: 'Un Dernier Verre',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-1.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-2.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-3.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-4.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-5.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-6.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-7.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-8.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-9.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-10.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-11.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-12.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-13.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-14.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-15.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-16.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-17.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
        {
          url: '/picture/project/unDernierVerre/unDernierVerre-18.jpg',
          name: '#editorialdesign #Un dernier Verrre',
        },
      ],
    },
    {
      name: 'Lafineco',
      tag: '#branding #webdesign',
      picture: [
        {
          url: '/picture/project/lafineco/lafineco-1.jpg',
          name: '#branding #webdesign',
        },
        {
          url: '/picture/project/lafineco/lafineco-2.jpg',
          name: '#branding #webdesign',
        },
        {
          url: '/picture/project/lafineco/lafineco-3.jpg',
          name: '#branding #webdesign',
        },
      ],
    },
    {
      name: 'Dalziel',
      tag: '#photography',
      picture: [
        {
          url: '/picture/project/dalziel/dalziel-1.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-2.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-3.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-4.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-5.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-6.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-7.jpg',
          name: '#photography #Dalziel',
        },
        {
          url: '/picture/project/dalziel/dalziel-8.jpg',
          name: '#photography #Dalziel',
        },
      ],
    },
    {
      name: 'IMM',
      tag: '#webdesign #traniningwork',
      picture: [
        {
          url: '/picture/project/imm/imm-1.jpg',
          name: '#webdesign #traniningwork #IMM',
        },
        {
          url: '/picture/project/imm/imm-2.jpg',
          name: '#webdesign #traniningwork #IMM',
        },
        {
          url: '/picture/project/imm/imm-3.jpg',
          name: '#webdesign #traniningwork #IMM',
        },
        {
          url: '/picture/project/imm/imm-4.jpg',
          name: '#webdesign #traniningwork #IMM',
        },
        {
          url: '/picture/project/imm/imm-5.jpg',
          name: '#webdesign #traniningwork #IMM',
        },
      ],
    },
    {
      name: 'Diversion',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/diversion/diversion-1.jpg',
          name: '#editorialdesign #Diversion',
        },
        {
          url: '/picture/project/diversion/diversion-2.jpg',
          name: '#editorialdesign #Diversion',
        },
        {
          url: '/picture/project/diversion/diversion-3.jpg',
          name: '#editorialdesign #Diversion',
        },
        {
          url: '/picture/project/diversion/diversion-4.jpg',
          name: '#editorialdesign #Diversion',
        },
        {
          url: '/picture/project/diversion/diversion-5.jpg',
          name: '#editorialdesign #Diversion',
        },
        {
          url: '/picture/project/diversion/diversion-6.jpg',
          name: '#editorialdesign #Diversion',
        },
      ],
    },
    {
      name: 'Colombaix',
      tag: '#photography',
      picture: [
        {
          url: '/picture/project/colombaix/colombaix-1.jpg',
          name: '#photography #Colombaix',
        },
        {
          url: '/picture/project/colombaix/colombaix-2.jpg',
          name: '#photography #Colombaix',
        },
        {
          url: '/picture/project/colombaix/colombaix-3.jpg',
          name: '#photography #Colombaix',
        },
        {
          url: '/picture/project/colombaix/colombaix-4.jpg',
          name: '#photography #Colombaix',
        },
        {
          url: '/picture/project/colombaix/colombaix-5.jpg',
          name: '#photography #Colombaix',
        },
      ],
    },
    {
      name: 'Nom à Jamais Provisoire',
      tag: '#editorialdesign',
      picture: [
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-1.jpg',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-2.jpg',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-3.jpg',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-4.jpg',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
        },
        {
          url: '/picture/project/nomAJamaisProvisoire/nomAJmaisProvisoire-5.jpg',
          name: '#editorialdesign #Nom à Jamais Provisoire ',
        },
      ],
    },
    { name: 'Bond', tag: '#appdesign', picture: [{ url: '', name: '' }] },
  ],
})

const toogleDropdown = () => {
  projectData.isOpen = !projectData.isOpen
}

const selectProject = (project: any) => {
  if (project.name !== projectData.selectProject.name) {
    projectData.selectProject = project
  }
  projectData.selectProject = project
  projectData.isOpen = false
}
</script>

<style scoped lang="scss">
.project {
  border-bottom: 1px solid #b9b9b9;
}

.project__blockFixed {
  position: fixed;
  top: 39px;
  right: 0;
  left: 0;
  background-color: $colorLight;
  z-index: 1;
}

.project__blockName {
  display: flex;
  align-items: center;
  margin-left: $gutter * 1.5;
}

.project__icon {
  margin-right: 10px;
  transition: transform 0.4s ease-in-out;

  &--open {
    transform: rotate(180deg);
  }
}

.project__buttonDropdown {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100vw;
  height: 41px;
}

.project__dropdownMenu {
  margin-left: $gutter * 4.5;
  margin-right: $gutter * 2;
}

.project__dropdownItem {
  margin-bottom: $gutter;
  display: flex;
  justify-content: space-between;
}

.project__tag {
  color: #b9b9b9;

  &--gutter {
    margin-right: $gutter * 3;
  }
}

.project__listPictureProject {
  line-height: 0;
}

@media screen and (min-width: 1024px) {
  .project__pictureFlexWeb {
    display: flex;
    flex-wrap: wrap;
  }

  .project__listPictureProject {
    width: 50%;
  }
}

.slide-fade-enter-active {
  transition: all 0.4s ease-in-out;
}

.slide-fade-leave-active {
  transition: all 0.4s ease-in;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
</style>
