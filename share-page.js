import {mountShare} from './share.js'
const box=document.querySelector('[data-share]')
mountShare(box,document.documentElement.lang,box.dataset.share)
