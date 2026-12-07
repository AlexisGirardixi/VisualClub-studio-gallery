export interface ProjectPicture {
  url: string
  name: string
  order?: number
}

export interface Project {
  name: string
  tag: string
  text: string
  picture: ProjectPicture[]
}

export const useMainStore = defineStore('mainStore', {
  state: (): { selectProject: Project } => ({
    selectProject: {
      name: 'Hills',
      tag: '#webdesign #traniningwork',
      text: 'project.hills',
      picture: [
        {
          url: '/picture/project/hills/hills-1.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 0,
        },
        {
          url: '/picture/project/hills/hills-2.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 1,
        },
        {
          url: '/picture/project/hills/hills-3.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 3,
        },
        {
          url: '/picture/project/hills/hills-4.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 2,
        },
        {
          url: '/picture/project/hills/hills-5.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 4,
        },
        {
          url: '/picture/project/hills/hills-6.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 5,
        },
        {
          url: '/picture/project/hills/hills-7.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 7,
        },
        {
          url: '/picture/project/hills/hills-8.webp',
          name: '#webdesign #traniningwork #Hills',
          order: 6,
        },
      ],
    },
  }),
})
